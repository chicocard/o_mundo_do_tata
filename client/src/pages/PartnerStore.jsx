import React, { useState } from 'react';
import { Store, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function PartnerStore() {
  const { addToast } = useToast();
  const [form, setForm] = useState({
    store_name: '',
    contact_name: '',
    email: '',
    phone: '',
    city_state: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/partners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        setSubmitted(true);
        addToast('Cadastro de parceiro enviado com sucesso! 🎉');
      } else {
        const data = await res.json();
        addToast(data.error || 'Erro ao enviar cadastro', 'error');
      }
    } catch (err) {
      console.error(err);
      addToast('Erro ao enviar dados do parceiro', 'error');
    }
  };

  return (
    <div className="container" style={{ padding: '3.5rem 1.5rem', maxWidth: '720px' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div className="badge badge-science" style={{ marginBottom: '0.85rem' }}>
          <Store size={14} /> Seja uma Loja ou Escola Parceira
        </div>
        <h1 style={{ fontSize: '2.4rem', marginBottom: '0.75rem' }}>
          Revenda o Mundo do Tatá na Sua Loja! 🏫🛍️
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}>
          Ofereça as etiquetas autorais desenhadas pelo Tatá & amigos e os kits de ciências na sua papelaria, livraria ou cantina escolar com condições especiais de atacado.
        </p>
      </div>

      {submitted ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
          <CheckCircle2 size={56} color="#06D6A0" style={{ marginBottom: '1rem' }} />
          <h2 style={{ color: '#06D6A0', fontFamily: 'Fredoka, sans-serif' }}>Obrigado pelo Interesse!</h2>
          <p style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
            Recebemos os dados da <strong>{form.store_name}</strong>. Nossa equipe entrará em contato em até 24 horas úteis.
          </p>
          <button onClick={() => setSubmitted(false)} className="btn btn-primary">Enviar Outro Cadastro</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '2.5rem' }}>
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ fontSize: '0.88rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Nome da Loja, Papelaria ou Escola:</label>
            <input type="text" required value={form.store_name} onChange={e => setForm({ ...form, store_name: e.target.value })} placeholder="Ex: Papelaria Mundo Criativo" style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1' }} />
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ fontSize: '0.88rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Nome do Responsável:</label>
            <input type="text" required value={form.contact_name} onChange={e => setForm({ ...form, contact_name: e.target.value })} placeholder="Ex: Maria Santos" style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <label style={{ fontSize: '0.88rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>E-mail Comercial:</label>
              <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="contato@loja.com" style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1' }} />
            </div>
            <div>
              <label style={{ fontSize: '0.88rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Telefone / WhatsApp:</label>
              <input type="text" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="(11) 99999-9999" style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1' }} />
            </div>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ fontSize: '0.88rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Cidade e Estado:</label>
            <input type="text" required value={form.city_state} onChange={e => setForm({ ...form, city_state: e.target.value })} placeholder="Ex: Campinas / SP" style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1' }} />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ fontSize: '0.88rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Observações (opcional):</label>
            <textarea rows={3} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Conte um pouco sobre seu estabelecimento ou volume estimado" style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1' }} />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}>
            <Send size={18} /> Enviar Cadastro de Parceiro
          </button>
        </form>
      )}
    </div>
  );
}
