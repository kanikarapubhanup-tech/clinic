import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Loader2, CreditCard, Smartphone, Building2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: (transactionId: string, method: string) => void;
    amount: number;
    doctorName?: string;
}

export function PaymentModal({ isOpen, onClose, onSuccess, amount, doctorName }: PaymentModalProps) {
    const [step, setStep] = useState<'method' | 'processing' | 'success'>('method');
    const [method, setMethod] = useState('card');
    const [isProcessing, setIsProcessing] = useState(false);

    // Reset state when modal opens
    useEffect(() => {
        if (isOpen) {
            setStep('method');
            setMethod('card');
            setIsProcessing(false);
        }
    }, [isOpen]);

    const handlePayment = async () => {
        setIsProcessing(true);
        // Simulate network delay
        setTimeout(() => {
            setStep('processing');
            // Simulate processing time
            setTimeout(() => {
                setStep('success');
                setIsProcessing(false);
                // Auto close after success
                setTimeout(() => {
                    const mockTxnId = `TXN${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
                    onSuccess(mockTxnId, method);
                }, 1500);
            }, 2000);
        }, 1000);
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !isProcessing && !open && onClose()}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Secure Payment</DialogTitle>
                    <DialogDescription>
                        Complete your booking for Dr. {doctorName || 'Consultation'}
                    </DialogDescription>
                </DialogHeader>

                {step === 'method' && (
                    <div className="space-y-6 py-4">
                        <div className="bg-muted p-4 rounded-lg flex justify-between items-center">
                            <span className="text-sm font-medium">Total Amount</span>
                            <span className="text-xl font-bold">₹{amount}</span>
                        </div>

                        <RadioGroup value={method} onValueChange={setMethod} className="space-y-4">
                            <div className="flex items-center space-x-2 border p-4 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                                <RadioGroupItem value="card" id="card" />
                                <Label htmlFor="card" className="flex items-center gap-3 cursor-pointer w-full">
                                    <div className="bg-primary/10 p-2 rounded-full text-primary">
                                        <CreditCard className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-semibold">Credit/Debit Card</div>
                                        <div className="text-xs text-muted-foreground">Visa, Mastercard, RuPay</div>
                                    </div>
                                </Label>
                            </div>

                            <div className="flex items-center space-x-2 border p-4 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                                <RadioGroupItem value="upi" id="upi" />
                                <Label htmlFor="upi" className="flex items-center gap-3 cursor-pointer w-full">
                                    <div className="bg-primary/10 p-2 rounded-full text-primary">
                                        <Smartphone className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-semibold">UPI</div>
                                        <div className="text-xs text-muted-foreground">Google Pay, PhonePe, Paytm</div>
                                    </div>
                                </Label>
                            </div>

                            <div className="flex items-center space-x-2 border p-4 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                                <RadioGroupItem value="netbanking" id="netbanking" />
                                <Label htmlFor="netbanking" className="flex items-center gap-3 cursor-pointer w-full">
                                    <div className="bg-primary/10 p-2 rounded-full text-primary">
                                        <Building2 className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-semibold">Net Banking</div>
                                        <div className="text-xs text-muted-foreground">All major banks supported</div>
                                    </div>
                                </Label>
                            </div>
                        </RadioGroup>
                    </div>
                )}

                {step === 'processing' && (
                    <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
                        <div className="relative">
                            <div className="h-16 w-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                        </div>
                        <h3 className="text-lg font-semibold">Processing Payment...</h3>
                        <p className="text-sm text-muted-foreground">Please do not close this window</p>
                    </div>
                )}

                {step === 'success' && (
                    <div className="py-8 flex flex-col items-center justify-center space-y-4 text-center animate-in zoom-in-95 duration-300">
                        <div className="h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 mb-2">
                            <CheckCircle2 className="h-10 w-10" />
                        </div>
                        <h3 className="text-xl font-bold text-green-600">Payment Successful!</h3>
                        <p className="text-muted-foreground">Redirecting to confirmation...</p>
                    </div>
                )}

                <DialogFooter>
                    {step === 'method' && (
                        <div className="flex w-full gap-4">
                            <Button variant="outline" onClick={onClose} className="w-full" disabled={isProcessing}>
                                Cancel
                            </Button>
                            <Button onClick={handlePayment} className="w-full" disabled={isProcessing}>
                                {isProcessing ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    `Pay ₹${amount}`
                                )}
                            </Button>
                        </div>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
