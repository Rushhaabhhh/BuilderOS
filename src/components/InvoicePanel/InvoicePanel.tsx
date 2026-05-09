import { useState, useRef } from 'react';
import { Invoice } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Download, CloudUpload, CheckCircle2, Share2, Copy, Check } from 'lucide-react';
import { downloadInvoiceJSON, pinInvoiceToIPFS } from '@/services/invoice.service';
import { shareInvoice } from '@/services/storage.service';

interface InvoicePanelProps {
  invoice: Invoice | null;
  onInvoiceUpdate: (invoice: Invoice) => void;
}

export function InvoicePanel({ invoice, onInvoiceUpdate }: InvoicePanelProps) {
  const [isPinning, setIsPinning] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const rateRef = useRef<HTMLInputElement>(null);
  const currencyRef = useRef<HTMLInputElement>(null);
  const walletRef = useRef<HTMLInputElement>(null);

  const handleCopyJson = async () => {
    if (!invoice) return;
    await navigator.clipboard.writeText(JSON.stringify(invoice, null, 2));
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handlePinToIPFS = async () => {
    if (!invoice) return;
    setIsPinning(true);
    try {
      const pinnedInvoice = await pinInvoiceToIPFS(invoice);
      onInvoiceUpdate(pinnedInvoice);
    } catch (e) {
      console.error(e);
    } finally {
      setIsPinning(false);
    }
  };

  const handleShare = async () => {
    if (!invoice) return;
    await shareInvoice(invoice);
  };

  if (!invoice) {
    return (
      <Card className="h-full border-border/50">
        <CardHeader>
          <CardTitle className="text-base">⚡ Web3 Settlement</CardTitle>
          <CardDescription>Generate an invoice to get paid for your contributions.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-12 text-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-secondary/40 flex items-center justify-center">
            <Download className="w-6 h-6 text-muted-foreground" />
          </div>
          <p className="text-sm text-muted-foreground italic">Load a builder profile to generate a verifiable invoice.</p>
        </CardContent>
      </Card>
    );
  }

  const previewPayload = {
    invoiceId: invoice.invoiceId,
    builder: invoice.builder.github,
    period: invoice.period,
    amount: `${invoice.paymentTerms.requested} ${invoice.paymentTerms.currency}`,
    contributions: invoice.contributions.length,
    protocols: invoice.paymentTerms.paymentProtocols,
    ipfsCid: invoice.storage.ipfsCid,
  };

  return (
    <Card className="flex flex-col h-full relative overflow-hidden border-border/50 shadow-card">
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-primary" />

      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            ⚡ Web3 Settlement
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono text-xs border-primary/30 text-primary">
              {invoice.invoiceId.slice(4, 12).toUpperCase()}
            </Badge>
            {invoice.storage.ipfsCid && (
              <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-xs">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                IPFS
              </Badge>
            )}
          </div>
        </div>
        <CardDescription>On-chain verifiable invoice · builderos/invoice/v1</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 flex-1">
        {/* Payment Fields */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Amount</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-muted-foreground text-sm">$</span>
              <Input
                ref={rateRef}
                type="number"
                defaultValue={invoice.paymentTerms.requested}
                className="pl-7 h-9 text-sm bg-secondary/30 border-border/50"
                onChange={e => onInvoiceUpdate({ ...invoice, paymentTerms: { ...invoice.paymentTerms, requested: Number(e.target.value) } })}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Currency</label>
            <Input
              ref={currencyRef}
              defaultValue={invoice.paymentTerms.currency}
              className="h-9 text-sm bg-secondary/30 border-border/50"
              onChange={e => onInvoiceUpdate({ ...invoice, paymentTerms: { ...invoice.paymentTerms, currency: e.target.value } })}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">Wallet Address</label>
          <Input
            ref={walletRef}
            placeholder="0x… (ERC-20 compatible)"
            defaultValue={invoice.paymentTerms.walletAddress}
            className="h-9 text-sm font-mono bg-secondary/30 border-border/50"
            onChange={e => onInvoiceUpdate({ ...invoice, paymentTerms: { ...invoice.paymentTerms, walletAddress: e.target.value } })}
          />
        </div>

        {/* Payment protocols */}
        <div className="flex gap-1.5 flex-wrap">
          {invoice.paymentTerms.paymentProtocols.map(p => (
            <span key={p} className="tag text-xs">{p}</span>
          ))}
        </div>

        {/* JSON Preview */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-muted-foreground">JSON Preview</label>
            <button onClick={handleCopyJson} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
              {isCopied ? <><Check className="w-3 h-3 text-emerald-400" /> Copied!</> : <><Copy className="w-3 h-3" /> Copy</>}
            </button>
          </div>
          <div className="bg-secondary/30 border border-border/50 rounded-lg p-3 overflow-x-auto max-h-36 overflow-y-auto">
            <pre className="text-xs font-mono text-muted-foreground leading-relaxed">
              {JSON.stringify(previewPayload, null, 2)}
            </pre>
          </div>
        </div>

        {invoice.storage.ipfsCid && (
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/20 text-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
            <span className="text-muted-foreground">Pinned · </span>
            <span className="font-mono text-emerald-400 truncate">{invoice.storage.ipfsCid}</span>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex gap-2 pt-4 border-t border-border/50 flex-wrap">
        <Button variant="outline" className="flex-1 h-9 text-xs gap-1.5 border-border/50" onClick={() => downloadInvoiceJSON(invoice)}>
          <Download className="w-3.5 h-3.5" /> Download JSON
        </Button>
        <Button variant="outline" className="h-9 px-3 border-border/50" onClick={handleShare}>
          <Share2 className="w-3.5 h-3.5" />
        </Button>
        <Button
          className="flex-1 h-9 text-xs gap-1.5 bg-gradient-primary hover:opacity-90 text-white border-transparent"
          onClick={handlePinToIPFS}
          disabled={isPinning || !!invoice.storage.ipfsCid}
        >
          {isPinning ? (
            <><CloudUpload className="w-3.5 h-3.5 animate-bounce" /> Pinning…</>
          ) : invoice.storage.ipfsCid ? (
            <><CheckCircle2 className="w-3.5 h-3.5" /> Pinned to IPFS</>
          ) : (
            <><CloudUpload className="w-3.5 h-3.5" /> Pin to IPFS</>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
