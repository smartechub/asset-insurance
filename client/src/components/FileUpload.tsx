import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, File as FileIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  label: string;
  value?: string;
  onChange: (value: string) => void;
  className?: string;
}

export function FileUpload({ label, value, onChange, className }: FileUploadProps) {
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    // In a real app, we would upload to server here.
    // For MVP, we simulate upload and return a fake URL.
    setIsUploading(true);
    
    setTimeout(() => {
      const file = acceptedFiles[0];
      // Simulate a URL based on filename for display purposes
      onChange(`https://storage.example.com/${file.name}`);
      setIsUploading(false);
    }, 1500);
  }, [onChange]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    maxFiles: 1,
    multiple: false
  });

  if (value) {
    return (
      <div className={cn("space-y-2", className)}>
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          {label}
        </label>
        <div className="relative flex items-center p-4 border rounded-xl bg-muted/30 group">
          <FileIcon className="w-8 h-8 text-primary/40 mr-4" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate text-foreground">
              {value.split('/').pop() || "Attached File"}
            </p>
            <p className="text-xs text-muted-foreground">Uploaded successfully</p>
          </div>
          <button
            type="button"
            onClick={() => onChange("")}
            className="p-2 rounded-full hover:bg-destructive/10 hover:text-destructive text-muted-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("space-y-2", className)}>
      <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
        {label}
      </label>
      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed rounded-xl p-6 transition-all duration-200 cursor-pointer flex flex-col items-center justify-center text-center",
          isDragActive 
            ? "border-primary bg-primary/5 scale-[1.01]" 
            : "border-border hover:border-primary/50 hover:bg-muted/50",
          isUploading && "opacity-50 pointer-events-none"
        )}
      >
        <input {...getInputProps()} />
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 text-primary">
          <UploadCloud className={cn("w-6 h-6", isUploading && "animate-bounce")} />
        </div>
        {isUploading ? (
          <p className="text-sm text-muted-foreground">Uploading...</p>
        ) : (
          <>
            <p className="text-sm font-medium text-foreground">
              {isDragActive ? "Drop the file here" : "Click to upload or drag & drop"}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Supports ZIP, PDF, JPG, PNG
            </p>
          </>
        )}
      </div>
    </div>
  );
}
