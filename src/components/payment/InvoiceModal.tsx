import { useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Appointment } from '@/types';
import { Printer, Download, Building2 } from 'lucide-react';
import { format } from 'date-fns';
import { doctors } from '@/data/mockData';

interface InvoiceModalProps {
    isOpen: boolean;
    onClose: () => void;
    appointment: Appointment | null;
}

export function InvoiceModal({ isOpen, onClose, appointment }: InvoiceModalProps) {
    if (!appointment || !appointment.payment) return null;

    const doctor = doctors.find(d => d.id === appointment.doctorId);
    const invoiceDate = format(new Date(appointment.payment.createdAt), 'PPP');

    const handlePrint = () => {
        window.print();
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl bg-white mb-[10vh]">
                <div id="invoice-content" className="p-4 space-y-6">
                    {/* Header */}
                    <div className="flex justify-between items-start border-b pb-6">
                        <div className="flex items-center gap-3">
                            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                                <Building2 className="h-6 w-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold tracking-tight">Swetha Saiphani</h2>
                                <p className="text-sm text-muted-foreground">Multi-Speciality Clinic</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <h3 className="text-lg font-semibold text-primary">INVOICE</h3>
                            <p className="text-sm text-muted-foreground">#{appointment.payment.transactionId?.substring(0, 10)}</p>
                            <p className="text-sm text-muted-foreground">{invoiceDate}</p>
                        </div>
                    </div>

                    {/* Bill To */}
                    <div className="grid grid-cols-2 gap-8 py-4">
                        <div>
                            <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Billed To</h4>
                            <p className="font-medium text-lg">{appointment.patient?.firstName || 'Guest'} {appointment.patient?.lastName || 'Patient'}</p>
                            <p className="text-sm text-muted-foreground">{appointment.patient?.email}</p>
                            <p className="text-sm text-muted-foreground">{appointment.patient?.phone}</p>
                        </div>
                        <div className="text-right">
                            <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Service Details</h4>
                            <p className="font-medium">Consultation</p>
                            <p className="text-sm text-muted-foreground">Dr. {doctor?.firstName} {doctor?.lastName}</p>
                            <p className="text-sm text-muted-foreground capitalize">{doctor?.specialization.name}</p>
                        </div>
                    </div>

                    {/* Line Items */}
                    <div className="bg-muted/30 rounded-lg overflow-hidden">
                        <div className="grid grid-cols-4 gap-4 p-3 bg-muted/50 text-xs font-medium text-muted-foreground uppercase">
                            <div className="col-span-2">Description</div>
                            <div className="text-right">Rate</div>
                            <div className="text-right">Amount</div>
                        </div>
                        <div className="grid grid-cols-4 gap-4 p-4 border-t border-border/50 text-sm">
                            <div className="col-span-2 font-medium">Medical Consultation - {appointment.type}</div>
                            <div className="text-right">₹{appointment.payment.amount}</div>
                            <div className="text-right font-medium">₹{appointment.payment.amount}</div>
                        </div>
                    </div>

                    {/* Total */}
                    <div className="flex justify-end pt-2">
                        <div className="w-1/2 space-y-2">
                            <div className="flex justify-between py-2 border-t border-b">
                                <span className="font-bold text-lg">Total Paid</span>
                                <span className="font-bold text-lg text-primary">₹{appointment.payment.amount}</span>
                            </div>
                            <p className="text-xs text-muted-foreground text-right italic">
                                Paid via {appointment.payment.method?.toUpperCase()} on {invoiceDate}
                            </p>
                        </div>
                    </div>
                </div>

                <DialogFooter className="flex-col sm:flex-row gap-2 mt-4 print:hidden">
                    <Button variant="outline" onClick={onClose}>Close</Button>
                    <Button onClick={handlePrint}>
                        <Printer className="w-4 h-4 mr-2" />
                        Print Invoice
                    </Button>
                </DialogFooter>
            </DialogContent>

            <style>{`
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    #invoice-content, #invoice-content * {
                        visibility: visible;
                    }
                    #invoice-content {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                    }
                    .print\\:hidden {
                        display: none;
                    }
                }
            `}</style>
        </Dialog>
    );
}
