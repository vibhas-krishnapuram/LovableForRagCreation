import React from 'react';
import { FileText, File, FileCode } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';

interface DocumentListProps {
    documents: string[];
}

const getFileIcon = (fileName: string) => {
    if (fileName.endsWith('.pdf')) return <FileText className="h-4 w-4 text-red-500" />;
    if (fileName.endsWith('.txt')) return <FileText className="h-4 w-4 text-gray-500" />;
    if (fileName.endsWith('.py') || fileName.endsWith('.js') || fileName.endsWith('.ts')) return <FileCode className="h-4 w-4 text-blue-500" />;
    return <File className="h-4 w-4 text-gray-400" />;
};

export const DocumentList: React.FC<DocumentListProps> = ({ documents }) => {
    return (
        <Card className="h-full border-border/50 shadow-sm bg-background/50 backdrop-blur-sm flex flex-col">
            <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                    Knowledge Base
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto">
                {documents.length === 0 ? (
                    <div className="text-center text-sm text-muted-foreground py-8">
                        No documents added yet
                    </div>
                ) : (
                    <ul className="space-y-2">
                        {documents.map((doc, idx) => (
                            <li
                                key={idx}
                                className="flex items-center gap-2 p-2 rounded-md hover:bg-secondary/50 transition-colors text-sm"
                            >
                                {getFileIcon(doc)}
                                <span className="truncate" title={doc}>
                                    {doc}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </CardContent>
        </Card>
    );
};
