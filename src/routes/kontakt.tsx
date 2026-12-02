import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, ArrowUpRight, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";
export const Route = createFileRoute("/kontakt")({
  head: () => seo("Kontakt", "Javite se FRAN&HERC timu — pitanja, prijedlozi i priče o Hrvatskoj."),
  component: Contact,
});
function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  return (
    <main className="section page-top">
      <p className="eyebrow">
        <Mail size={14} /> RAZGOVOR POČINJE OVDJE
      </p>
      <h1 className="page-title">Javite nam se.</h1>
      <p className="section-intro mb-12">
        Imate pitanje, prijedlog ili priču koju želite podijeliti? Voljeli bismo vas čuti.
      </p>
      <div className="contact-grid">
        <div>
          <h2>Tu smo za vaše priče.</h2>
          <p className="section-intro mb-8">
            Za suradnje, prijedloge destinacija i pitanja o projektu obratite se našem timu.
          </p>
          {["franniksic120@gmail.com", "ivano.herceg116@gmail.com"].map((mail) => (
            <a
              key={mail}
              href={`mailto:${mail}`}
              className="flex justify-between gap-3 items-center py-5 border-b border-border text-sm break-all"
            >
              <span className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                {mail}
              </span>
              <ArrowUpRight size={16} className="shrink-0" />
            </a>
          ))}
        </div>
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = `mailto:franniksic120@gmail.com,ivano.herceg116@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${name}\n${email}\n\n${message}`)}`;
          }}
        >
          <label>
            Ime i prezime
            <input
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Vaše ime i prezime"
            />
          </label>
          <label>
            E-mail adresa
            <input
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vasa@email.hr"
            />
          </label>
          <label>
            Predmet
            <input
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="O čemu želite razgovarati?"
            />
          </label>
          <label>
            Poruka
            <textarea
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Vaša poruka…"
            />
          </label>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Izravno slanje čeka potvrdu domene franherc.hr. Trenutačno poruku možete otvoriti u
            svojoj aplikaciji za e-poštu i poslati je od tamo.
          </p>
          <Button type="submit" className="justify-self-start">
            <Send />
            Otvori poruku u e-pošti
          </Button>
        </form>
      </div>
    </main>
  );
}
