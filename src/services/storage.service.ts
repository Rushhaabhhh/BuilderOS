import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { Network } from '@capacitor/network';
import { Invoice } from '@/lib/types';

/**
 * Capacitor Filesystem wrapper — saves & retrieves invoices locally.
 */
export async function saveInvoiceLocally(invoice: Invoice): Promise<void> {
  try {
    await Filesystem.writeFile({
      path: `builderos/invoices/${invoice.invoiceId}.json`,
      data: JSON.stringify(invoice, null, 2),
      directory: Directory.Documents,
      encoding: Encoding.UTF8,
      recursive: true,
    });
    console.log('[Storage] Invoice saved locally:', invoice.invoiceId);
  } catch (err) {
    // Fall through gracefully in web environments where Filesystem is unavailable
    console.warn('[Storage] Filesystem unavailable, skipping local save:', err);
  }
}

/**
 * Loads all saved invoices from device storage.
 */
export async function loadSavedInvoices(): Promise<Invoice[]> {
  try {
    const result = await Filesystem.readdir({
      path: 'builderos/invoices',
      directory: Directory.Documents,
    });

    const invoices: Invoice[] = [];
    for (const file of result.files) {
      const content = await Filesystem.readFile({
        path: `builderos/invoices/${file.name}`,
        directory: Directory.Documents,
        encoding: Encoding.UTF8,
      });
      invoices.push(JSON.parse(content.data as string));
    }
    return invoices;
  } catch {
    return [];
  }
}

/**
 * Shares an invoice file via native share sheet.
 */
export async function shareInvoice(invoice: Invoice): Promise<void> {
  try {
    await Share.share({
      title: `BuilderOS Invoice ${invoice.invoiceId}`,
      text: `Builder: ${invoice.builder.github} — Amount: ${invoice.paymentTerms.requested} ${invoice.paymentTerms.currency}`,
      dialogTitle: 'Share Invoice',
    });
  } catch {
    // Web fallback — copy to clipboard
    await navigator.clipboard.writeText(JSON.stringify(invoice, null, 2));
  }
}

/**
 * Checks network connectivity.
 */
export async function isOnline(): Promise<boolean> {
  try {
    const status = await Network.getStatus();
    return status.connected;
  } catch {
    return navigator.onLine;
  }
}

/**
 * Persists a reflection entry to local storage (web-compatible).
 */
export function saveReflection(username: string, text: string): void {
  const key = `builderos:reflections:${username}`;
  const existing = JSON.parse(localStorage.getItem(key) || '[]') as Array<{ text: string; date: string }>;
  existing.unshift({ text, date: new Date().toISOString() });
  localStorage.setItem(key, JSON.stringify(existing.slice(0, 50))); // Keep last 50
}

/**
 * Retrieves reflection entries for a user.
 */
export function loadReflections(username: string): Array<{ text: string; date: string }> {
  const key = `builderos:reflections:${username}`;
  return JSON.parse(localStorage.getItem(key) || '[]');
}
