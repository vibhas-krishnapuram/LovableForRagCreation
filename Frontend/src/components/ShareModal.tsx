import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/Dialog';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/Select';
import { ragAPI } from '../services/api';

interface ShareModalProps {
    isOpen: boolean;
    onClose: () => void;
    ragId: string;
    ragName: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, ragId, ragName }) => {
    const [targetUserId, setTargetUserId] = useState('');
    const [role, setRole] = useState('viewer');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleShare = async () => {
        if (!targetUserId.trim()) {
            setError('Please enter a user ID');
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await ragAPI.share(ragId, targetUserId, role);
            setSuccess(`Successfully shared "${ragName}" with ${targetUserId}`);
            setTimeout(() => {
                onClose();
                setSuccess('');
                setTargetUserId('');
                setRole('viewer');
            }, 2000);
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Failed to share RAG');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Share "{ragName}"</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    {error && (
                        <div className="bg-destructive/10 text-destructive text-sm p-2 rounded">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="bg-green-500/10 text-green-500 text-sm p-2 rounded">
                            {success}
                        </div>
                    )}
                    <div className="grid gap-2">
                        <Label htmlFor="userId">User ID</Label>
                        <Input
                            id="userId"
                            value={targetUserId}
                            onChange={(e) => setTargetUserId(e.target.value)}
                            placeholder="Enter user ID to share with"
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="role">Role</Label>
                        <Select value={role} onValueChange={setRole}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="viewer">Viewer (Read Only)</SelectItem>
                                <SelectItem value="editor">Editor (Can edit)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={onClose} disabled={loading}>
                        Cancel
                    </Button>
                    <Button onClick={handleShare} disabled={loading}>
                        {loading ? 'Sharing...' : 'Share'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
