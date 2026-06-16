"use client";

import { useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import { apiClient } from "@/lib/api";
import { useFaqs, type Faq } from "@/lib/hooks/use-faqs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader,
  DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import toast from "react-hot-toast";
import { Plus, Trash2, Loader2, HelpCircle } from "lucide-react";

export default function FaqsPage() {
  const { data: session } = useSession();
  const token = session?.accessToken;
  const { faqs, isLoading, error, mutate } = useFaqs();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState<Faq | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [saving, setSaving] = useState(false);

  const handleCreate = useCallback(async () => {
    if (!question.trim() || !answer.trim()) {
      toast.error("Soru ve cevap zorunludur");
      return;
    }
    setSaving(true);
    try {
      await apiClient.post("/api/faq", { question, answer }, token);
      toast.success("SSS oluşturuldu");
      setDialogOpen(false);
      setQuestion("");
      setAnswer("");
      await mutate();
    } catch {
      toast.error("SSS oluşturulamadı");
    } finally {
      setSaving(false);
    }
  }, [question, answer, token, mutate]);

  const handleDelete = useCallback(async () => {
    if (!deleting) return;
    try {
      await apiClient.delete(`/api/faq/${deleting.id}`, token);
      toast.success("SSS silindi");
      setDeleteOpen(false);
      setDeleting(null);
      await mutate();
    } catch {
      toast.error("SSS silinemedi");
    }
  }, [deleting, token, mutate]);

  return (
    <div className="container mx-auto max-w-3xl py-8">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <HelpCircle className="h-6 w-6 text-muted-foreground" />
          <div>
            <h1 className="text-2xl font-semibold">SSS Yönetimi</h1>
            <p className="text-sm text-muted-foreground">
              Sıkça sorulan soruları yönetin
            </p>
          </div>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Yeni
        </Button>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : error ? (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <p className="text-destructive">SSS&apos;ler yüklenirken bir hata oluştu</p>
          <Button variant="outline" onClick={() => mutate()}>
            Tekrar dene
          </Button>
        </div>
      ) : faqs.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <p className="text-muted-foreground">Henüz SSS bulunmuyor</p>
          <Button variant="outline" onClick={() => setDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            İlk SSS&apos;yi oluştur
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {faqs.map((faq) => (
            <Card key={faq.id}>
              <CardContent className="flex items-start justify-between gap-4 p-4">
                <div className="space-y-1">
                  <p className="font-semibold">{faq.question}</p>
                  <p className="text-sm text-muted-foreground">{faq.answer}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setDeleting(faq);
                    setDeleteOpen(true);
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Create dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Yeni SSS</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="question">Soru</Label>
              <Input
                id="question"
                placeholder="Soru"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="answer">Cevap</Label>
              <textarea
                id="answer"
                placeholder="Cevap"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={4}
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              disabled={saving}
            >
              İptal
            </Button>
            <Button onClick={handleCreate} disabled={saving}>
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Oluştur
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirm dialog */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>SSS Sil</DialogTitle>
          </DialogHeader>
          <p className="py-2 text-sm text-muted-foreground">
            Bu SSS&apos;yi silmek istediğinize emin misiniz?
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              İptal
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Sil
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
