"""
OGXAI ProductIQ - Product Intelligence Scoring Engine
Dynamically computes multi-dimensional intelligence scores (0 - 100) based on:
- Completeness (25%)
- Accuracy (25%)
- Consistency (20%)
- Source Coverage (15%)
- AI Confidence (15%)
"""

from typing import List, Dict, Any, Tuple

STANDARD_MOTOR_FIELDS = [
    "power", "voltage", "frequency", "phase", "iprating",
    "efficiency", "rpm", "current", "framsize", "poles",
    "mountingtype", "coolingmethod", "insulationclass", "application"
]

class ScoringService:
    @staticmethod
    def calculate_score(
        specs: List[Dict[str, Any]],
        enrichments: List[Dict[str, Any]],
        validation_checks: List[Dict[str, Any]],
        overview: Dict[str, Any] = None
    ) -> Tuple[int, Dict[str, int]]:
        """
        Calculates authoritative Product Intelligence Score and dimension breakdown.
        """
        # 1. Completeness (25%)
        # Map present keys
        present_keys = set()
        for s in specs:
            k = (s.get("key") or s.get("field", "")).lower().replace(" ", "").replace("_", "")
            if s.get("value") and s.get("status") != "rejected":
                present_keys.add(k)

        # Count how many standard motor fields are resolved
        matched_standards = sum(1 for f in STANDARD_MOTOR_FIELDS if any(f in pk for pk in present_keys))
        completeness_ratio = min(1.0, (matched_standards + len(specs) * 0.1) / max(len(STANDARD_MOTOR_FIELDS), 1))
        completeness_score = int(min(100, max(50, completeness_ratio * 100)))

        # 2. Accuracy (25%)
        if not validation_checks:
            accuracy_score = 95
        else:
            total_checks = len(validation_checks)
            failed_count = sum(1 for c in validation_checks if c.get("status") == "failed")
            warning_count = sum(1 for c in validation_checks if c.get("status") == "warning")
            penalty = (failed_count * 25) + (warning_count * 4)
            accuracy_score = max(40, min(100, 100 - penalty))

        # 3. Consistency (20%)
        # Check electrical & mechanical consistency
        consistency_score = 92
        # Deduct if there are conflicting checks
        if any("contradiction" in c.get("message", "").lower() for c in validation_checks):
            consistency_score -= 20
        if any(e.get("actionStatus") == "pending" for e in enrichments):
            consistency_score -= 4

        # 4. Source Coverage (15%)
        verified_specs = [s for s in specs if not s.get("isAiEnriched", False)]
        with_citations = [
            s for s in verified_specs 
            if s.get("source") and (s["source"].get("page") or s["source"].get("snippet"))
        ]
        if verified_specs:
            source_coverage = int((len(with_citations) / len(verified_specs)) * 100)
        else:
            source_coverage = 80
        source_coverage_score = max(50, min(100, source_coverage))

        # 5. AI Confidence (15%)
        confidences = [s.get("confidence", 90) for s in specs if s.get("confidence") is not None]
        if confidences:
            ai_confidence_score = int(sum(confidences) / len(confidences))
        else:
            ai_confidence_score = 90
        ai_confidence_score = max(50, min(100, ai_confidence_score))

        # Weighted calculation
        total_score = int(
            (completeness_score * 0.25) +
            (accuracy_score * 0.25) +
            (consistency_score * 0.20) +
            (source_coverage_score * 0.15) +
            (ai_confidence_score * 0.15)
        )
        total_score = max(10, min(100, total_score))

        metrics = {
            "completeness": completeness_score,
            "accuracy": accuracy_score,
            "consistency": consistency_score,
            "sourceCoverage": source_coverage_score,
            "aiConfidence": ai_confidence_score
        }

        return total_score, metrics
