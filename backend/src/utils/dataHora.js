const FORMATO_ISO_LOCAL = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

function doisDigitos(numero) {
  return String(numero).padStart(2, '0');
}

export function formatarDataHoraLocal(data) {
  const ano = data.getFullYear();
  const mes = doisDigitos(data.getMonth() + 1);
  const dia = doisDigitos(data.getDate());
  const hora = doisDigitos(data.getHours());
  const minuto = doisDigitos(data.getMinutes());
  return `${ano}-${mes}-${dia}T${hora}:${minuto}`;
}

export function formatoValido(str) {
  if (typeof str !== 'string' || !FORMATO_ISO_LOCAL.test(str)) return false;
  const [dataParte, horaParte] = str.split('T');
  const [ano, mes, dia] = dataParte.split('-').map(Number);
  const [hora, minuto] = horaParte.split(':').map(Number);

  const data = new Date(ano, mes - 1, dia, hora, minuto);
  return (
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia &&
    data.getHours() === hora &&
    data.getMinutes() === minuto
  );
}

export function somarMinutos(inicio, minutos) {
  const data = new Date(inicio);
  data.setMinutes(data.getMinutes() + Number(minutos));
  return formatarDataHoraLocal(data);
}

export function agora() {
  return formatarDataHoraLocal(new Date());
}

// Data local de hoje no formato YYYY-MM-DD (sem toISOString, que usa UTC)
export function hoje() {
  return agora().slice(0, 10);
}
