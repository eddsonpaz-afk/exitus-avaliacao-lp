const utms = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
function attribution(source) {
  return Object.fromEntries(utms.map(key => [key, source[key] ?? '']));
}
async function send(payload) {
  const endpoint = process.env.CENTRAL_LEADS_URL;
  if (!endpoint) throw new Error('Central de Leads sem configuração');
  const response = await fetch(endpoint, {
    method: 'POST', headers: { 'Content-Type':'application/json' },
    body: JSON.stringify(payload), signal: AbortSignal.timeout(25000)
  });
  const result = await response.json();
  if (!response.ok || result.ok !== true || !result.id ||
     (payload.simulacao && result.simulacao_id !== payload.simulacao.id)) {
    throw new Error('Central de Leads não confirmou a gravação');
  }
  return result;
}
async function simulate(leadId, payload, id, respostas) {
  return send({ ...payload, simulacao: { id, lead_id: leadId, respostas } });
}
export { attribution, send, simulate };
