import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/layout/PageHeader";
import { UploadBox } from "../components/upload/UploadBox";
import { FilePreview } from "../components/upload/FilePreview";
import { UploadInstructions } from "../components/upload/UploadInstructions";
import { useProductContext } from "../context/ProductContext";
import { Sparkles, ShieldCheck, ArrowLeft } from "lucide-react";
import { Button } from "../components/common/Button";

export function UploadProduct() {
  const navigate = useNavigate();
  const { uploadedFile, setUploadedFile, showToast } = useProductContext();
  const [errorMessage, setErrorMessage] = useState(null);

  const handleFileSelected = (fileInfo) => {
    setErrorMessage(null);
    setUploadedFile(fileInfo);
    showToast(`Loaded ${fileInfo.name}. Ready for AI analysis.`, "info");
  };

  const handleRemove = () => {
    setUploadedFile(null);
    setErrorMessage(null);
  };

  const handleAnalyze = () => {
    if (!uploadedFile) {
      setErrorMessage("Please select a valid document before starting AI analysis.");
      return;
    }
    navigate("/processing");
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
      {/* Header */}
      <PageHeader
        title="Upload Product Document"
        subtitle="Transform unstructured PDFs, technical datasheets, and engineering manuals into verified, commerce-ready product intelligence."
        actions={
          <Button
            variant="ghost"
            size="sm"
            icon={ArrowLeft}
            onClick={() => navigate("/")}
          >
            Back to Dashboard
          </Button>
        }
      />

      {/* Error Alert if any */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center justify-between">
          <span>⚠ {errorMessage}</span>
          <button
            onClick={() => setErrorMessage(null)}
            className="text-rose-400 hover:underline font-medium"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Upload Zone or File Preview */}
      {!uploadedFile ? (
        <UploadBox
          onFileSelected={handleFileSelected}
          onError={(err) => {
            setErrorMessage(err);
            showToast(err, "error");
          }}
        />
      ) : (
        <FilePreview
          fileData={uploadedFile}
          onRemove={handleRemove}
          onAnalyze={handleAnalyze}
        />
      )}

      {/* Supported Documents Guide */}
      <UploadInstructions />
    </div>
  );
}
