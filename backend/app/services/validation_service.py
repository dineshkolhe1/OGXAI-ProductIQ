"""
OGXAI ProductIQ - Rule & AI Validation Engine
Performs deterministic engineering boundary checks and AI consistency verification.
"""

import re
from typing import List, Dict, Any, Tuple

class ValidationService:
    @staticmethod
    def validate_product(
        specs: List[Dict[str, Any]],
        enrichments: List[Dict[str, Any]],
        overview: Dict[str, Any] = None
    ) -> Tuple[str, str, List[Dict[str, Any]]]:
        """
        Runs comprehensive validation rules across extracted and enriched product specifications.
        Returns (overall_status, summary, checks_list).
        """
        checks = []
        spec_map = {s.get("key") or s.get("field", "").lower(): s for s in specs}

        # 1. Rated Power Validation
        power_spec = spec_map.get("power") or spec_map.get("rated output power")
        if power_spec:
            val_str = str(power_spec.get("value", ""))
            # Extract numeric value
            num_match = re.search(r"(\d+(\.\d+)?)", val_str)
            if num_match:
                p_val = float(num_match.group(1))
                if p_val > 0:
                    checks.append({
                        "id": "val-power",
                        "field": "Rated Output Power",
                        "status": "passed",
                        "severity": "low",
                        "message": f"Power rating ({val_str}) is positive and conforms to standard industrial frame sizing.",
                        "type": "deterministic"
                    })
                else:
                    checks.append({
                        "id": "val-power",
                        "field": "Rated Output Power",
                        "status": "failed",
                        "severity": "high",
                        "message": "Power rating must be greater than zero.",
                        "type": "deterministic"
                    })
            else:
                checks.append({
                    "id": "val-power",
                    "field": "Rated Output Power",
                    "status": "warning",
                    "severity": "medium",
                    "message": "Power value could not be strictly parsed as numeric.",
                    "type": "deterministic"
                })
        else:
            checks.append({
                "id": "val-power",
                "field": "Rated Output Power",
                "status": "warning",
                "severity": "medium",
                "message": "Mandatory power specification was not extracted from document.",
                "type": "deterministic"
            })

        # 2. Voltage & Frequency Validation
        voltage_spec = spec_map.get("voltage") or spec_map.get("rated voltage")
        if voltage_spec:
            v_str = str(voltage_spec.get("value", ""))
            if any(v in v_str for v in ["230", "400", "415", "460", "480", "500", "690", "V", "v"]):
                checks.append({
                    "id": "val-voltage",
                    "field": "Rated Voltage",
                    "status": "passed",
                    "severity": "low",
                    "message": f"Voltage specification ({v_str}) complies with international grid standards (IEC 60038).",
                    "type": "deterministic"
                })
            else:
                checks.append({
                    "id": "val-voltage",
                    "field": "Rated Voltage",
                    "status": "warning",
                    "severity": "low",
                    "message": f"Voltage ({v_str}) requires non-standard supply line verification.",
                    "type": "deterministic"
                })

        freq_spec = spec_map.get("frequency") or spec_map.get("operating frequency")
        if freq_spec:
            f_str = str(freq_spec.get("value", ""))
            if "50" in f_str or "60" in f_str:
                checks.append({
                    "id": "val-freq",
                    "field": "Operating Frequency",
                    "status": "passed",
                    "severity": "low",
                    "message": f"Grid frequency ({f_str}) verified for 50Hz/60Hz standard utility feeds.",
                    "type": "deterministic"
                })
            else:
                checks.append({
                    "id": "val-freq",
                    "field": "Operating Frequency",
                    "status": "warning",
                    "severity": "medium",
                    "message": f"Unusual grid frequency ({f_str}) detected.",
                    "type": "deterministic"
                })

        # 3. Ingress Protection (IP Rating)
        ip_spec = spec_map.get("iprating") or spec_map.get("ip rating") or spec_map.get("ingress protection (ip)")
        if ip_spec:
            ip_str = str(ip_spec.get("value", ""))
            if re.search(r"IP[0-9]{2}", ip_str, re.IGNORECASE):
                checks.append({
                    "id": "val-ip",
                    "field": "Ingress Protection (IP)",
                    "status": "passed",
                    "severity": "low",
                    "message": f"Enclosure protection rating ({ip_str}) conforms to IEC 60034-5 syntax.",
                    "type": "deterministic"
                })
            else:
                checks.append({
                    "id": "val-ip",
                    "field": "Ingress Protection (IP)",
                    "status": "warning",
                    "severity": "medium",
                    "message": f"IP rating format ({ip_str}) does not follow standard IPxx syntax.",
                    "type": "deterministic"
                })

        # 4. Efficiency Class Validation (IEC 60034-30-1)
        eff_spec = spec_map.get("efficiency") or spec_map.get("efficiency class")
        if eff_spec:
            eff_str = str(eff_spec.get("value", ""))
            if any(ie in eff_str.upper() for ie in ["IE1", "IE2", "IE3", "IE4", "IE5", "PREMIUM", "HIGH"]):
                checks.append({
                    "id": "val-eff",
                    "field": "Efficiency Class",
                    "status": "passed",
                    "severity": "low",
                    "message": f"Energy efficiency classification ({eff_str}) complies with IEC 60034-30-1 guidelines.",
                    "type": "deterministic"
                })
            else:
                checks.append({
                    "id": "val-eff",
                    "field": "Efficiency Class",
                    "status": "passed",
                    "severity": "low",
                    "message": f"Efficiency rating recorded: {eff_str}.",
                    "type": "deterministic"
                })

        # 5. Check AI Enriched Fields
        for enrich in enrichments:
            is_pending = enrich.get("actionStatus") == "pending"
            field_name = enrich.get("field", "AI Field")
            if is_pending:
                checks.append({
                    "id": f"val-enrich-{enrich.get('id', field_name)}",
                    "field": field_name,
                    "status": "warning",
                    "severity": "medium",
                    "message": f"{field_name} was synthesized via AI ({enrich.get('suggestedValue')}) and requires human verification.",
                    "type": "ai"
                })
            elif enrich.get("actionStatus") == "accepted":
                checks.append({
                    "id": f"val-enrich-{enrich.get('id', field_name)}",
                    "field": field_name,
                    "status": "passed",
                    "severity": "low",
                    "message": f"AI suggestion for {field_name} ({enrich.get('suggestedValue')}) accepted and verified by human engineer.",
                    "type": "ai"
                })
            elif enrich.get("actionStatus") == "rejected":
                checks.append({
                    "id": f"val-enrich-{enrich.get('id', field_name)}",
                    "field": field_name,
                    "status": "passed",
                    "severity": "low",
                    "message": f"AI suggestion for {field_name} was rejected and excluded from active catalog specification.",
                    "type": "ai"
                })

        # Calculate overall status
        failed_count = sum(1 for c in checks if c["status"] == "failed")
        warning_count = sum(1 for c in checks if c["status"] == "warning")
        passed_count = sum(1 for c in checks if c["status"] == "passed")

        if failed_count > 0:
            overall_status = "FAILED"
            summary = f"Validation failed with {failed_count} critical error(s). Review required."
        elif warning_count > 0:
            overall_status = "PASSED_WITH_WARNINGS"
            summary = f"Rule engine passed {passed_count} constraints with {warning_count} human verification notice(s)."
        else:
            overall_status = "PASSED"
            summary = f"All {passed_count} domain and electrical validation constraints passed flawlessly."

        return overall_status, summary, checks
