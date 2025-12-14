import React, { useCallback, useState } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';
import { Button } from './ui/Button';

interface FileUploaderProps {
    onUpload: (files: File[]) => Promise<void>;
    isUploading: boolean;
}

export const FileUploader: React.FC<FileUploaderProps> = ({ onUpload, isUploading }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files?.length) {
            const newFiles = Array.from(e.dataTransfer.files);
            setSelectedFiles(prev => [...prev, ...newFiles]);
        }
    }, []);

    const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.length) {
            const newFiles = Array.from(e.target.files);
            setSelectedFiles(prev => [...prev, ...newFiles]);
        }
    }, []);

    const removeFile = useCallback((index: number) => {
        setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    }, []);

    const handleUpload = async () => {
        if (selectedFiles.length === 0) return;
        await onUpload(selectedFiles);
        setSelectedFiles([]);
    };

    return (
        <div className="flex flex-col gap-3">
            <div
                className={`
          relative border-2 border-dashed rounded-xl p-6 transition-all duration-200 ease-in-out
          flex flex-col items-center justify-center text-center cursor-pointer
          ${isDragging
                        ? 'border-primary bg-primary/5'
                        : 'border-muted-foreground/25 hover:border-primary/50 hover:bg-secondary/30'
                    }
        `}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById('docs-upload-input')?.click()}
            >
                <input
                    id="docs-upload-input"
                    type="file"
                    multiple
                    className="hidden"
                    onChange={handleFileSelect}
                    accept=".pdf,.docx,.txt"
                />
                <div className="bg-secondary rounded-full p-2 mb-3">
                    <Upload className={`h-5 w-5 ${isDragging ? 'text-primary' : 'text-muted-foreground'}`} />
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium">
                        Drag & drop files or click to browse
                    </p>
                    <p className="text-xs text-muted-foreground">
                        PDF, DOCX, TXT supported
                    </p>
                </div>
            </div>

            {selectedFiles.length > 0 && (
                <div className="space-y-2">
                    <div className="space-y-2 max-h-32 overflow-y-auto pr-1 custom-scrollbar">
                        {selectedFiles.map((file, idx) => (
                            <div key={idx} className="flex items-center justify-between text-sm bg-secondary/50 p-2 rounded-md">
                                <span className="truncate flex-1 text-xs">{file.name}</span>
                                <button
                                    onClick={() => removeFile(idx)}
                                    className="p-1 hover:text-destructive transition-colors"
                                    disabled={isUploading}
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </div>
                        ))}
                    </div>
                    <Button
                        className="w-full"
                        onClick={handleUpload}
                        disabled={isUploading}
                        size="sm"
                    >
                        {isUploading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Uploading...
                            </>
                        ) : (
                            'Upload Files'
                        )}
                    </Button>
                </div>
            )}
        </div>
    );
};
