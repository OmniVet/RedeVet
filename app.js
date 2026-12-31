import { firebaseConfig, NOME_DO_SITE, CONTATO_LGPD } from './config.js';

const SDK = 'https://www.gstatic.com/firebasejs/12.19.0/';
const DEMO = firebaseConfig.apiKey === 'COLE_AQUI';
const CAT = { vet: 'Médico(a) veterinário(a)', est: 'Estagiário(a) de veterinária', aux: 'Auxiliar veterinário(a)',
  emp: 'Empresa', banho: 'Extra: banhista e tosador(a)' };
const VAGAS = ['Plantonista','Clínico geral (fixo)','Anestesista','Cirurgião(ã)','Especialista','Ultrassonografista',
  'Auxiliar veterinário(a)','Estagiário(a)','Recepcionista','Banhista e tosador(a)'];
const CONTRATOS = { CLT: 'CLT', PJ: 'CNPJ (PJ)', 'Autônomo': 'Autônomo', Indiferente: 'Indiferente' };
const ESTAGIO = 'Estagiário(a)';
const contratoVaga = (p, v) => v === ESTAGIO ? 'Contrato de estágio' : CONTRATOS[p.contratos?.[v] || 'Indiferente'];
const aceita = (c, f) => c === f || c === 'Indiferente';
function combinaContrato(p, f, vaga) {
  if (p.categoria === 'est') return false;
  if (p.categoria !== 'emp') return !!p.contrato && aceita(p.contrato, f);
  return (vaga ? [vaga] : p.vagas || []).some(v => v !== ESTAGIO && aceita(p.contratos?.[v] || 'Indiferente', f));
}
const UFS = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'];
const TIPOS_CURSO = ['Especialização (pós)','Residência','Mestrado','Doutorado','Pós-doutorado','Extensão / atualização'];
const OFERECE = ['Consultas','Exames','Cirurgias','Acompanhamento de internação','Laudos','Responsabilidade técnica','Teleorientação','Atendimento domiciliar'];
const EXTRAS = ['Orientação de trabalhos científicos','Revisão de texto e análise estatística','Palestras e aulas','Treinamento de equipes',
  'Consultoria em gestão de clínicas','Perícia veterinária'];
const PLANTAO = ['Consultas','Sutura','Acompanhamento e monitoramento de internação','Emergência e reanimação','Acesso venoso e fluidoterapia',
  'Coleta de amostras','Sondagem','Transfusão de sangue'];
const FOTO_TESTE = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAFAAUADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD6IooorY4QooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAopHZURnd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MV1ngVPkvJPdV/ma6cGr1o/10OLMHbDy+X5o6miiivfPlwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAMfxZD52iSkDJiZZP1wf51wVeozxLPBJC/wB2RSp/EV5jNE0MzxSDDoxU/UV5GYwtJT7nv5TUvCUOwyiiivOPWCiiigAooooAKKKKACiiigAooooAK7nwfD5WjhyOZXLfgOB/KuHRWd1RBlmIAHua9Os4Ba2kMC9I0C16GXQvNy7HlZtUtTUO7/Imooor2D58KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAri/GVkYb5bpB+7nGG9mH+IrtKralZpf2UlvJwGHDf3T2Nc+Jo+2puPU6sHX9hVUnt1PM6KkuYJLaeSGZdsiHBFR18+1bRn1SaaugrkPGFxq2mX9tqNtK8mnxkb4Rwqnod3qD69jXX0jKGUqwDKRggjIIpxdncZmaLrtjq8YNtKFmx80LnDr+Hf6itTp1rkdV8EWlxIZdPlazkzkLjcgPt3H4VRGjeLLMbbXUfMQcD9/8A0YVfLF7MR3lZusa1ZaREWu5R5mPlhXl2/Dt9TXKnSPF12NtxqHloeD+/xx/wEVc0vwPawyCXUp2u5M5KD5UP17mjlit2AeE7zVtX1W41CWRotNbIWI8qT0AX6dzXYU2NFjRUjVVRRhVUYAHoBTqiTuxhRRT4InnmSKJS0jnaqjuaSVxN21ZteELE3Go/aHH7q35+rHp/jXcVT0mxTT7GO3TBI5dv7zHqauV9BhqPsaaT3PlsZiPb1XJbdAoooroOQKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAxPEmj/2hD50A/0qMcD++PT6+lcMwKsQwIIOCD2r1SsTXtCj1DM0G2K67ns/19/evOxeE9p78Nz1sBj/AGf7upt0fY4Wipbm3ltZmiuI2jkHUMP85qKvIaadme8mmroKKKKBhRRRQAUUVJbwS3EqxQRtJI3RVGTQlfRCbSV2RgZOBya7fwzo/wBij+03K/6S4wFP/LMf4ml0HQEscT3W2S56gdVj+nqfet2vXwmE5PfnueFj8f7RezpbdX3CiiivRPICiiigAooooAKKKKACiiigAooooAKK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';
const TOSA = ['Banho','Tosa higiênica','Tosa na máquina','Tosa na tesoura','Tosa da raça','Desembolo de pelos','Atende gatos'];
const TERMO_EMP = 'Como empresa, declaro que represento o estabelecimento e que as vagas anunciadas são verdadeiras e respeitam a legislação.';
const FUNCOES = ['Clínico geral (diurno)','Plantonista','Anestesista','Cirurgião(ã)'];
const AREAS = ['Dermatologia','Endocrinologia','Cardiologia','Oncologia','Nefrologia','Urologia','Homeopatia','Geriatria',
  'Neurologia','Cirurgia (especialista)','Anestesiologia','Oftalmologia','Ortopedia','Gastroenterologia','Diagnóstico por imagem','Ultrassonografia','Otologia',
  'Odontologia','Felinos','Animais silvestres','Grandes animais','Patologia clínica','Medicina intensiva','Acupuntura',
  'Nutrição','Comportamento','Clínica médica','Saúde pública'];
const ATENDE = ['Volante','Local fixo','Plantão da especialidade'];
const NIVEIS = ['Pós-graduação','Residência','Mestrado','Doutorado','Pós-doutorado'];
const FORMACOES = NIVEIS.flatMap(n => [n + ' (concluído)', n + ' (cursando)']);
const PROCEDIMENTOS = {
  'Cardiologia': ['Consulta cardiológica','Eletrocardiograma','Aferição de pressão arterial','Holter','Ecocardiograma'],
  'Ultrassonografia': ['Ultrassom abdominal','Ultrassom gestacional','Ultrassom musculoesquelético','Ultrassom ocular',
    'Ultrassom cervical','Ultrassom de tórax','Ultrassom de emergência','Ultrassom somente em horário comercial','Ecocardiograma'],
  'Oncologia': ['Consulta oncológica','Cirurgia oncológica','Quimioterapia','Eletroquimioterapia','Criocirurgia'],
  'Dermatologia': ['Consulta dermatológica','Raspado de pele','Tricograma','Cultura fúngica','Citologia de pele',
    'Citologia oncótica','Teste alérgico em cães e gatos (prick test)','Otoscopia','Lavado otológico'],
  'Otologia': ['Otoscopia','Lavado otológico']
};
const TODOS_PROC = [...new Set(Object.values(PROCEDIMENTOS).flat())];
const CIRURGIAS = ['Castração','Tecidos moles','Ortopédica'];
const CURSOS = ['Medicina intensiva','Reanimação (RCP)','Urgência e emergência','Anestesia e analgesia','Ultrassonografia'];
const DISP = ['Horário comercial','Fora do horário comercial','Noturno','Domingos e feriados','Plantão','Vaga fixa','Estágio'];
const HORARIO = 'Horário comercial: segunda a sexta, das 8h às 18h, e sábado, das 8h às 12h.';
const CIDADES = ['Fortaleza','Caucaia','Maracanaú','Eusébio','Aquiraz','Maranguape','Pacatuba','Horizonte','Itaitinga','Pacajus'];
const TODA = 'Toda Fortaleza';
const BAIRROS_FOR = ['Aldeota','Benfica','Bom Jardim','Cambeba','Centro','Cidade dos Funcionários','Cocó','Conjunto Ceará',
  'Dionísio Torres','Edson Queiroz','Fátima','Guararapes','Itaperi','Joaquim Távora','José Walter','Maraponga','Meireles',
  'Messejana','Mondubim','Montese','Mucuripe','Papicu','Parangaba','Parquelândia','Passaré','Praia de Iracema','Praia do Futuro',
  'Rodolfo Teófilo','Sapiranga','Varjota','Barra do Ceará','Antônio Bezerra'];
const BAIRROS = [TODA, ...BAIRROS_FOR.sort((a, b) => a.localeCompare(b)), 'Icaraí (Caucaia)', 'Cumbuco (Caucaia)', 'Jurema (Caucaia)'];
const SERVICOS = ['Ultrassom com aparelho próprio','Ultrassom com aparelho da clínica','Raio-X: realiza o exame',
  'Raio-X: lauda o exame','Raio-X com aparelho próprio','Raio-X com aparelho da clínica',
  'Anestesia: material próprio e medicações','Anestesia: material próprio, sem medicações','Anestesia: sem material próprio e sem medicações'];
const PRAZO = 'Seu cadastro será analisado em até 72 horas úteis.';
const TERMO_RESP = 'Declaro que as informações e o documento enviados são verdadeiros e meus. Respondo pelos serviços que anuncio e só ofereço o que estou habilitado(a) a fazer. Usarei a plataforma apenas para fins profissionais, com respeito, sem assédio e sem conteúdo impróprio. Sei que a administração pode recusar ou bloquear o meu acesso e que a plataforma não participa da contratação nem garante vagas ou serviços.';
const TERMO_LGPD = `Autorizo o tratamento dos meus dados conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018). CPF, RG, data de nascimento, telefone e documento são usados só para confirmar minha identidade e só a administração os vê. A foto do documento é apagada após a aprovação. Meu perfil profissional fica visível aos membros aprovados. Os dados ficam em servidores do Google (Firebase). Posso pedir acesso, correção ou exclusão dos meus dados em: ${CONTATO_LGPD}.`;

function cpfValido(v) {
  const c = v.replace(/\D/g, '');
  if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
  return [9, 10].every(n => {
    let s = 0; for (let i = 0; i < n; i++) s += +c[i] * (n + 1 - i);
    return (s * 10 % 11) % 10 === +c[n];
  });
}
function cnpjValido(v) { // aceita o CNPJ numérico e o alfanumérico
  const c = v.toUpperCase().replace(/[^0-9A-Z]/g, '');
  if (!/^[0-9A-Z]{12}\d{2}$/.test(c) || /^(.)\1+$/.test(c)) return false;
  return [12, 13].every(n => {
    let s = 0; for (let i = 0; i < n; i++) s += (c.charCodeAt(i) - 48) * ((n - 1 - i) % 8 + 2);
    return (s % 11 < 2 ? 0 : 11 - s % 11) === +c[n];
  });
}
function idade(data) {
  const d = new Date(data + 'T12:00'), h = new Date();
  let a = h.getFullYear() - d.getFullYear();
  if (h < new Date(h.getFullYear(), d.getMonth(), d.getDate())) a--;
  return a;
}

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let db, eu = null, meu = null, souAdmin = false, aba = 'menu', perfis = [], verTodos = false;
let filtro = { oferece: '', proc: '', contrato: '', vaga: '', hab: '', cat: '', func: '', area: '', atende: '', form: '', serv: '', disp: '', bairro: '', cir: '', curso: '', int: '', cidade: '' };

function aviso(t) {
  const a = $('aviso'); a.textContent = t; a.hidden = false;
  clearTimeout(aviso.t); aviso.t = setTimeout(() => a.hidden = true, 4000);
}
async function tentar(fn) {
  try { await fn(); }
  catch (e) { console.error(e); aviso(e.code === 'permission-denied' ? 'Você não tem permissão para isso.' : 'Não deu certo. Tente de novo.'); }
}

/* ---------- banco: demonstração (memória) ou Firebase ---------- */
function bancoDemo() {
  const p = (id, pronome, nome, sobrenome, categoria, extra = {}) => [id, {
    pronome, nome, sobrenome, categoria, funcoes: [], cidade: 'Fortaleza', uf: 'CE', bio: 'Perfil fictício de demonstração.',
    areas: [], atende: [], local: '', formacao: [], detalheFormacao: '', titulo: '', cirurgias: [], cursos: [], cidades: ['Fortaleza'], bairros: [], outrosBairros: '', servicos: [], outrosCursos: '', urgencia: '', internacao: '',
    crmv: categoria === 'vet' ? '00000' : '', crmvUf: categoria === 'vet' ? 'CE' : '', faculdade: categoria === 'est' ? 'Faculdade Exemplo' : '',
    semestre: categoria === 'est' ? '8º' : '', disponibilidade: ['Horário comercial'], experiencia: 3, foto: '', status: 'aprovado', ...extra }];
  const t = {
    profiles: Object.fromEntries([
      p('demo', 'Dra.', 'Você', 'Exemplo', 'vet', { funcoes: [FUNCOES[0]] }),
      p('a', 'Dr.', 'Pedrinho', 'Clayton', 'vet', { funcoes: ['Plantonista', FUNCOES[0]], urgencia: 'sim', internacao: 'sim',
        foto: FOTO_TESTE, faculdade: 'Universidade Exemplo (fictícia)', anoFormacao: 2018,
        cursosDetalhados: [{ tipo: 'Especialização (pós)', nome: 'Cardiologia veterinária', instituicao: 'Instituto Exemplo', data: '2021' },
          { tipo: 'Extensão / atualização', nome: 'Ecocardiografia', instituicao: 'Instituto Exemplo', data: '2024' }],
        oferece: ['Consultas', 'Exames', 'Laudos'], extras: ['Orientação de trabalhos científicos', 'Palestras e aulas'],
        plantao: ['Consultas', 'Sutura', 'Acompanhamento e monitoramento de internação'],
        contrato: 'PJ', cursos: ['Medicina intensiva', 'Reanimação (RCP)'], areas: ['Cardiologia'], procedimentos: ['Consulta cardiológica', 'Eletrocardiograma', 'Ecocardiograma', 'Holter'], atende: ['Volante', 'Local fixo'], local: 'Hospital Veterinário Exemplo', formacao: ['Pós-graduação (concluído)', 'Mestrado (cursando)'], disponibilidade: ['Horário comercial', 'Plantão'], bairros: ['Aldeota', 'Meireles'], servicos: ['Ultrassom com aparelho próprio'] }),
      p('b', 'Dra.', 'Ana', 'Modelo', 'vet', { funcoes: ['Cirurgião(ã)'], cirurgias: ['Castração'], internacao: 'nao' }),
      p('c', 'Dr.', 'Diego', 'Amostra', 'vet', { funcoes: ['Cirurgião(ã)', 'Anestesista'], cirurgias: ['Tecidos moles', 'Ortopédica'],
        cidades: ['Fortaleza', 'Caucaia'], bairros: ['Icaraí (Caucaia)'], servicos: ['Anestesia: material próprio e medicações'], areas: ['Ortopedia'], titulo: 'Título fictício' }),
      p('d', '', 'Bruno', 'Teste', 'aux', { urgencia: 'sim', internacao: 'sim', disponibilidade: ['Noturno', 'Plantão'] }),
      p('e', '', 'Carla', 'Fictícia', 'est', { disponibilidade: ['Estágio'], horas: 20, experiencia: 0 }),
      p('h', '', 'Rita', 'Exemplo', 'banho', { habilidades: ['Banho', 'Tosa na tesoura', 'Atende gatos'] }),
      p('r', '', 'Rovete (exemplo)', '', 'emp', { bio: 'Empresa fictícia de demonstração.', vagas: ['Plantonista', 'Clínico geral (fixo)', 'Recepcionista'],
        h24: 'sim', endereco: 'Aldeota', contratos: { Plantonista: 'PJ', 'Clínico geral (fixo)': 'CLT', Recepcionista: 'CLT' }, detalheVagas: 'Plantões noturnos e de fim de semana.', disponibilidade: [], experiencia: 0 }),
      p('g', '', 'Gabi', 'Teste', 'est', { status: 'pendente' }),
    ]),
    contatos: { a: { whatsapp: '(00) 00000-0000', email: 'pedrinho@exemplo.com', publico: true },
      demo: { whatsapp: '', email: 'voce@exemplo.com', publico: false },
      b: { whatsapp: '(00) 00000-0000', email: 'ana@exemplo.com', publico: false } },
    galerias: {},
    documentos: { g: { cpf: '000.000.000-00', rg: '', nascimento: '2000-01-01', telefone: '(00) 00000-0000', foto: '', aceite: 0 } },
    pedidos: { b_demo: { de: 'b', para: 'demo', deNome: 'Ana Modelo', paraNome: 'Você Exemplo', status: 'pendente' } },
    denuncias: {}
  };
  return {
    async ler(c, id) { return t[c]?.[id] ? structuredClone(t[c][id]) : null; },
    async gravar(c, id, d) { t[c][id] = structuredClone(d); },
    async mudar(c, id, d) { Object.assign(t[c][id], d); },
    async apagar(c, id) { delete t[c][id]; },
    async criar(c, d) { t[c][Date.now()] = d; },
    async listar(c, campo, valor) {
      return Object.entries(t[c]).filter(([, d]) => !campo || d[campo] === valor).map(([id, d]) => ({ id, ...structuredClone(d) }));
    },
    async entrar() {}, async criarConta() {}, async recuperar() {}, async sair() { aviso('Na demonstração não há login.'); }
  };
}

async function bancoFirebase() {
  const [{ initializeApp }, A, F] = await Promise.all(
    ['firebase-app.js', 'firebase-auth.js', 'firebase-firestore.js'].map(m => import(SDK + m)));
  const app = initializeApp(firebaseConfig), auth = A.getAuth(app), fs = F.getFirestore(app);
  const ref = (c, id) => F.doc(fs, c, id);
  return {
    async ler(c, id) {
      try { const s = await F.getDoc(ref(c, id)); return s.exists() ? s.data() : null; }
      catch (e) { if (e.code === 'permission-denied') return null; throw e; }
    },
    gravar: (c, id, d) => F.setDoc(ref(c, id), d),
    mudar: (c, id, d) => F.updateDoc(ref(c, id), d),
    apagar: (c, id) => F.deleteDoc(ref(c, id)),
    criar: (c, d) => F.addDoc(F.collection(fs, c), d),
    async listar(c, campo, valor) {
      const partes = [F.collection(fs, c)];
      if (campo) partes.push(F.where(campo, '==', valor));
      const s = await F.getDocs(F.query(...partes, F.limit(500)));
      return s.docs.map(d => ({ id: d.id, ...d.data() }));
    },
    entrar: (email, senha) => A.signInWithEmailAndPassword(auth, email, senha),
    google: () => A.signInWithPopup(auth, new A.GoogleAuthProvider()),
    criarConta: (email, senha) => A.createUserWithEmailAndPassword(auth, email, senha),
    recuperar: email => A.sendPasswordResetEmail(auth, email),
    sair: () => A.signOut(auth),
    observar: fn => A.onAuthStateChanged(auth, fn)
  };
}

/* ---------- utilidades ---------- */
const fotoHtml = (p, extra = '') => /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p.foto || '')
  ? `<img class="foto ${extra}" src="${p.foto}" alt="">`
  : `<div class="foto ${extra}" aria-hidden="true">${esc([p.nome, p.sobrenome].map(x => (x || '')[0] || '').join(''))}</div>`;
const opcoes = (lista, atual, vazio) => `<option value="">${vazio}</option>` +
  lista.map(([v, t]) => `<option value="${esc(v)}" ${v === atual ? 'selected' : ''}>${esc(t)}</option>`).join('');
const pares = l => l.map(x => [x, x]);
const completo = p => p.categoria === 'emp' ? p.nome : `${p.nome} ${p.sobrenome}`;
const titulado = p => `${p.pronome ? p.pronome + ' ' : ''}${completo(p)}`;
const tags = l => l.map(a => `<span class="tag">${esc(a)}</span>`).join('');
const soCastra = p => p.cirurgias.length === 1 && p.cirurgias[0] === 'Castração';
const selos = p => (p.titulo ? '<span class="selo">★ Especialista</span>' : '')
  + (p.h24 === 'sim' ? '<span class="tag">Atende 24h</span>' : '')
  + (soCastra(p) ? '<span class="tag">Somente castração</span>' : '');
const atendeBairro = (p, b) => (p.bairros || []).includes(b)
  || ((p.bairros || []).includes(TODA) && !b.includes('(Caucaia)'))
  || (p.outrosBairros || '').toLowerCase().includes(b.toLowerCase());
const simNao = v => ({ sim: 'Sim', nao: 'Não' })[v] || 'Não informado';

function reduzirFoto(arquivo, max = 320, quadrada = true) {
  return new Promise((ok, erro) => {
    const img = new Image(), url = URL.createObjectURL(arquivo);
    img.onload = () => {
      const c = document.createElement('canvas'), lado = Math.min(img.width, img.height);
      const k = Math.min(1, max / Math.max(img.width, img.height));
      c.width = quadrada ? max : Math.round(img.width * k);
      c.height = quadrada ? max : Math.round(img.height * k);
      const g = c.getContext('2d');
      if (quadrada) g.drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, max, max);
      else g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', .72));
    };
    img.onerror = erro; img.src = url;
  });
}
const FOTO_OK = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
const galeriaHtml = l => `<div class="galeria">${l.filter(f => FOTO_OK.test(f)).map(f => `<img src="${f}" alt="Foto do perfil">`).join('')}</div>`;
async function lerGaleria(uid) { return (await db.ler('galerias', uid))?.fotos || []; }

/* ---------- telas ---------- */
const ICONES = {
  inicio: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>', busca: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  contatos: '<path d="M4 5h16v11H9l-5 4z"/>', perfil: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>',
  aprovar: '<path d="M4 12l5 5L20 6"/>', clinico: '<path d="M6 3v6a4 4 0 008 0V3M10 13v3a5 5 0 0010 0v-2"/><circle cx="20" cy="11" r="2"/>',
  plantao: '<path d="M20 14A8 8 0 1110 4a7 7 0 0010 10z"/>', anest: '<path d="M14 4l6 6M17 7l-10 10-3 1 1-3L15 5M9 11l4 4"/>',
  cirurgia: '<path d="M4 20l8-8M12 12l7-9c2 4 0 9-4 12z"/>', espec: '<path d="M12 3l3 6 6 1-4 4 1 7-6-3-6 3 1-7-4-4 6-1z"/>',
  imagem: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 15c2-6 8-6 10 0"/>', tosa: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8 8l12 12M8 16L20 4"/>',
  empresa: '<path d="M4 21V4h10v17M14 9h6v12M2 21h20M7 8h4M7 12h4M7 16h4"/>',
  equipe: '<circle cx="8" cy="9" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M2 20c1-6 11-6 12 0M15 16c3-2 6 0 7 3"/>'
};
const icone = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[n]}</svg>`;
const ATALHOS = [['clinico','Clínico',{ func: FUNCOES[0] }], ['plantao','Plantão',{ func: 'Plantonista' }], ['anest','Anestesia',{ func: 'Anestesista' }],
  ['cirurgia','Cirurgia',{ func: 'Cirurgião(ã)' }], ['espec','Especialistas',{ atende: 'qualquer' }], ['imagem','Imagem',{ serv: 'imagem' }],
  ['equipe','Auxiliares',{ cat: 'aux' }], ['perfil','Estagiários',{ cat: 'est' }],
  ['empresa','Empresas',{ cat: 'emp' }]];

function moldura(titulo, html, comMenu = true) {
  $('topo').innerHTML = `<h1>${esc(titulo)}</h1>`;
  $('tela').innerHTML = (DEMO ? '<div class="demo">Demonstração: perfis fictícios, nada é salvo. Não digite dados reais.</div>' : '') + html;
  const m = $('menu');
  m.hidden = !comMenu;
  const abas = [['menu','Início','inicio'], ['perto','Pesquisar','busca'], ['pedidos','Contatos','contatos'], ['eu','Perfil','perfil'],
    ...(souAdmin ? [['admin','Aprovar','aprovar']] : [])];
  m.innerHTML = abas.map(([id, t, i]) => `<button data-nav="${id}" class="${id === aba ? 'ativo' : ''}">${icone(i)}<span>${t}</span></button>`).join('');
  m.querySelectorAll('button').forEach(b => b.onclick = () => ir(b.dataset.nav));
  scrollTo(0, 0);
}
function ir(a) { aba = a; tentar(({ menu: telaMenu, perto: telaPerto, pedidos: telaPedidos, eu: telaEu, admin: telaAdmin })[a]); }
const limparFiltro = () => { for (const k of Object.keys(filtro)) filtro[k] = ''; verTodos = false; };
const linha = p => `<button class="card" data-id="${esc(p.id)}">${fotoHtml(p)}<span class="info"><b>${esc(titulado(p))}</b>
  <small>${esc(p.categoria === 'emp' ? 'Vagas: ' + (p.vagas?.map(v => `${v}: ${contratoVaga(p, v)}`).join(' · ') || 'nenhuma no momento') : p.funcoes.join(' · ') || CAT[p.categoria])}</small><small>${esc(p.cidade)}/${esc(p.uf)}</small>${selos(p)}</span><span class="seta">›</span></button>`;
const ligarCartoes = () => $('tela').querySelectorAll('.card').forEach(b => b.onclick = () => tentar(() => telaPerfil(b.dataset.id)));

async function telaMenu() {
  const ok = meu?.status === 'aprovado';
  if (ok) perfis = (await db.listar('profiles', 'status', 'aprovado')).filter(p => p.id !== eu.uid);
  moldura(meu ? `Olá, ${meu.pronome ? meu.pronome + ' ' : ''}${meu.nome}` : NOME_DO_SITE, `
    <div class="banner"><b>Encontre profissionais e vagas</b><span>Fortaleza e região metropolitana</span>
      <button data-aba="perto">Pesquisar perfil</button></div>
    <h3>Categorias</h3><div class="atalhos">${ATALHOS.map(([i, t], n) => `<button data-n="${n}">${icone(i)}<span>${t}</span></button>`).join('')}</div>
    <h3>Extras</h3><button class="largo" id="extra-tosa">Banho e tosa</button>
    <button class="largo" data-aba="eu">Meu perfil</button>
    ${ok ? `<h3>Empresas com vagas</h3><div class="lista">${perfis.filter(p => p.categoria === 'emp' && p.vagas?.length).slice(0, 3).map(linha).join('') || '<p class="sub">Nenhuma vaga no momento.</p>'}</div>
      <h3>Profissionais</h3><div class="lista">${perfis.filter(p => !['emp', 'banho'].includes(p.categoria)).slice(0, 4).map(linha).join('')}</div>`
      : `<p class="vazio">${PRAZO} Depois da aprovação você verá os outros perfis.</p>`}`);
  $('tela').querySelectorAll('[data-aba]').forEach(b => b.onclick = () => ir(b.dataset.aba));
  $('tela').querySelectorAll('[data-n]').forEach(b => b.onclick = () => { limparFiltro(); Object.assign(filtro, ATALHOS[b.dataset.n][2]); ir('perto'); });
  $('extra-tosa').onclick = () => { limparFiltro(); filtro.cat = 'banho'; ir('perto'); };
  ligarCartoes();
}

function telaLogin() {
  const off = DEMO ? 'disabled' : '';
  moldura(NOME_DO_SITE, `<div class="centro"><img class="logo" src="logo.png" alt="RedeVet" width="160" height="160"><h2>Rede profissional veterinária</h2>
    <p class="sub">Acesso liberado só após aprovação. Espaço exclusivamente profissional; seu perfil fica visível aos membros aprovados.</p></div>
    <form id="login" class="item"><button type="button" class="largo" id="google">Entrar com Google</button><p class="sub centro">ou use e-mail e senha</p><label>E-mail<input id="email" type="email" autocomplete="username" required ${off}></label>
    <label>Senha<input id="senha" type="password" autocomplete="current-password" minlength="6" required ${off}></label>
    <button class="pri largo">${DEMO ? 'Entrar na demonstração' : 'Entrar'}</button>
    <button type="button" class="largo" id="criar">Criar conta</button>
    <button type="button" class="link" id="esqueci">Esqueci a senha</button></form>
    <p class="sub centro">Contato: <a href="mailto:${esc(CONTATO_LGPD)}">${esc(CONTATO_LGPD)}</a></p>`, false);
  const com = async fn => {
    try { await fn(); }
    catch (e) { console.error(e); aviso(({ 'auth/email-already-in-use': 'Esse e-mail já tem conta.',
      'auth/invalid-credential': 'E-mail ou senha incorretos.', 'auth/weak-password': 'Use uma senha maior.',
      'auth/invalid-email': 'E-mail inválido.', 'auth/popup-closed-by-user': 'Login com Google cancelado.',
      'auth/popup-blocked': 'O navegador bloqueou a janela. Abra o site no Chrome ou Safari.',
      'auth/unauthorized-domain': 'Este endereço não está autorizado no Firebase.' })[e.code] || 'Não deu certo. Tente de novo.'); }
  };
  const demo = () => iniciar({ uid: 'demo', email: 'voce@exemplo.com' });
  $('login').onsubmit = e => { e.preventDefault(); com(() => DEMO ? demo() : db.entrar($('email').value, $('senha').value)); };
  $('google').onclick = () => com(() => DEMO ? demo() : db.google());
  $('criar').onclick = () => { if (DEMO) return com(() => iniciar({ uid: 'novo', email: 'novo@exemplo.com' })); if ($('login').reportValidity()) com(() => db.criarConta($('email').value, $('senha').value)); };
  $('esqueci').onclick = () => com(async () => {
    if (!$('email').value) return aviso('Digite seu e-mail primeiro.');
    await db.recuperar($('email').value); aviso('Se houver conta, você receberá um e-mail.');
  });
}

async function telaPerto() {
  if (meu?.status !== 'aprovado') {
    return moldura('Pesquisar perfil', `<p class="vazio">${!meu ? 'Preencha seu perfil para pedir acesso.'
      : meu.status === 'bloqueado' ? 'Seu acesso foi suspenso pela administração.'
      : `${PRAZO} Depois da aprovação você verá os outros perfis.`}</p>`);
  }
  perfis = (await db.listar('profiles', 'status', 'aprovado')).filter(p => p.id !== eu.uid);
  const sel = (k, rotulo, lista) => `<select id="f-${k}" aria-label="${rotulo}">${opcoes(lista, filtro[k], rotulo)}</select>`;
  moldura('Pesquisar perfil', `<details class="sec"><summary>Filtros</summary><div class="corpo"><div class="filtros">
    ${sel('cat', 'Categoria', Object.entries(CAT))}${sel('vaga', 'Empresa com vaga para', pares(VAGAS))}${sel('contrato', 'Contratação', Object.entries(CONTRATOS).slice(0, 3))}${sel('hab', 'Banho e tosa', pares(TOSA))}${sel('func', 'Tipo de vaga', pares(FUNCOES))}
    ${sel('area', 'Especialidade', pares(AREAS))}${sel('proc', 'Exame ou procedimento', pares(TODOS_PROC))}${sel('atende', 'Atendimento', pares(ATENDE))}${sel('form', 'Formação', pares(TIPOS_CURSO))}${sel('oferece', 'Serviço prestado', pares([...OFERECE, ...EXTRAS]))}${sel('cir', 'Cirurgia', pares(CIRURGIAS))}
    ${sel('curso', 'Curso', pares(CURSOS))}${sel('int', 'Internação', [['sim','Com internação'],['nao','Sem internação']])}
    ${sel('disp', 'Horário', pares(DISP))}${sel('serv', 'Serviço ou equipamento', pares(SERVICOS))}${sel('cidade', 'Cidade que atende', pares(CIDADES))}
    ${sel('bairro', 'Bairro que atende', pares(BAIRROS.slice(1)))}</div></div></details><div class="filtros topo"><button id="limpar">Limpar filtros</button><button id="todos">Ver todos</button></div><div id="ativo" class="sub"></div><div id="lista"></div>`);
  for (const k of Object.keys(filtro)) $('f-' + k).oninput = e => { filtro[k] = e.target.value; desenharGrade(); };
  $('limpar').onclick = () => { limparFiltro(); for (const k of Object.keys(filtro)) $('f-' + k).value = ''; desenharGrade(); };
  $('todos').onclick = () => { verTodos = true; desenharGrade(); };
  desenharGrade();
}

function desenharGrade() {
  $('ativo').textContent = filtro.atende === 'qualquer' ? 'Mostrando: especialistas' : filtro.serv === 'imagem' ? 'Mostrando: ultrassom e raio-X' : '';
  if (!verTodos && !Object.values(filtro).some(v => v.trim())) {
    $('lista').innerHTML = '<p class="vazio">Escolha um filtro para ver os perfis.</p>';
    return;
  }
  const lista = perfis.filter(p => (!filtro.cat || p.categoria === filtro.cat)
      && (!filtro.contrato || combinaContrato(p, filtro.contrato, filtro.vaga))
      && (!filtro.vaga || (p.vagas || []).includes(filtro.vaga))
      && (!filtro.hab || (p.habilidades || []).includes(filtro.hab))
      && (!filtro.func || p.funcoes.includes(filtro.func))
      && (!filtro.oferece || [...(p.oferece || []), ...(p.extras || [])].includes(filtro.oferece))
      && (!filtro.proc || (p.procedimentos || []).includes(filtro.proc))
      && (!filtro.area || p.areas.includes(filtro.area))
      && (!filtro.atende || (filtro.atende === 'qualquer' ? (p.atende || []).length || p.titulo : (p.atende || []).includes(filtro.atende)))
      && (!filtro.form || (p.cursosDetalhados || []).some(x => x.tipo === filtro.form))
      && (!filtro.cir || p.cirurgias.includes(filtro.cir))
      && (!filtro.curso || p.cursos.includes(filtro.curso))
      && (!filtro.int || p.internacao === filtro.int)
      && (!filtro.disp || p.disponibilidade.includes(filtro.disp))
      && (!filtro.serv || (filtro.serv === 'imagem' ? (p.servicos || []).some(x => !x.startsWith('Anestesia')) : (p.servicos || []).includes(filtro.serv)))
      && (!filtro.cidade || p.cidade === filtro.cidade || (p.cidades || []).includes(filtro.cidade))
      && (!filtro.bairro || atendeBairro(p, filtro.bairro)))
    .sort((a, b) => completo(a).localeCompare(completo(b)));
  $('lista').innerHTML = lista.length ? `<div class="lista">${lista.map(linha).join('')}</div>`
    : '<p class="vazio">Ninguém encontrado com esses filtros.</p>';
  ligarCartoes();
}

async function blocoContato(uid) {
  const c = await db.ler('contatos', uid);
  if (!c) return '';
  const n = (c.whatsapp || '').replace(/\D/g, '');
  return (n ? `<div>WhatsApp: <a href="https://wa.me/55${n}" target="_blank" rel="noopener">${esc(c.whatsapp)}</a></div>` : '')
    + `<div>E-mail: ${esc(c.email)}</div>`;
}

async function telaPerfil(id) {
  const p = perfis.find(x => x.id === id) || await db.ler('profiles', id);
  const meus = await db.listar('pedidos', 'de', eu.uid), deles = await db.listar('pedidos', 'para', eu.uid);
  const enviado = meus.find(x => x.para === id), recebido = deles.find(x => x.de === id);
  const fotos = await lerGaleria(id);
  const contato = await blocoContato(id);
  const acao = contato ? `<div class="item destaque">${contato}</div>`
    : recebido?.status === 'pendente' ? '<button class="pri largo" id="ver">Responder pedido de contato</button>'
    : enviado ? '<p class="vazio">Pedido de contato enviado.</p>'
    : '<button class="pri largo" id="pedir">Pedir contato</button>';
  moldura('Perfil', `<button id="voltar">← Voltar</button>
    <section class="capa">${fotoHtml(p, 'grande')}<h2>${esc(titulado(p))}</h2>
    <div>${CAT[p.categoria]} · ${esc(p.cidade)}/${esc(p.uf)}</div>${selos(p)}</section>
    ${p.categoria === 'emp' ? `<h3>Vagas abertas</h3>${(p.vagas || []).map(v => `<div class="item"><b>${esc(v)}</b><div class="sub">Contratação: ${esc(contratoVaga(p, v))}</div></div>`).join('') || '<span class="sub">Nenhuma no momento</span>'}
      ${p.detalheVagas ? `<p>${esc(p.detalheVagas)}</p>` : ''}
      ${p.bio ? `<h3>Sobre a empresa</h3><p>${esc(p.bio)}</p>` : ''}
      ${p.endereco ? `<h3>Endereço</h3><div>${esc(p.endereco)}</div>` : ''}` : `<div class="resumo"><div><b>${p.experiencia}</b><span>anos de experiência</span></div>
      <div><b>${simNao(p.urgencia).replace('Não informado', '–')}</b><span>urgência</span></div>
      <div><b>${simNao(p.internacao).replace('Não informado', '–')}</b><span>internação</span></div></div>
    ${p.bio ? `<h3>Sobre</h3><p>${esc(p.bio)}</p>` : ''}
    ${p.funcoes.length ? `<h3>Disponível para</h3>${tags(p.funcoes)}` : ''}
    ${p.categoria === 'est' ? `<h3>Contrato</h3><div>Contrato de estágio${p.horas ? ` · disponível <b>${esc(p.horas)} horas por semana</b>` : ''}</div>`
      : p.contrato ? `<h3>Contratação que aceita</h3>${tags([CONTRATOS[p.contrato]])}` : ''}
    <h3>Disponibilidade</h3>${tags(p.disponibilidade) || '<span class="sub">Não informado</span>'}
    <div class="sub">${HORARIO}</div>
    ${p.cidades?.length ? `<h3>Cidades onde atende</h3>${tags(p.cidades)}` : ''}
    ${p.bairros?.length || p.outrosBairros ? `<h3>Bairros onde atende</h3>${tags(p.bairros || [])}<div>${esc(p.outrosBairros)}</div>` : ''}
    ${p.servicos?.length ? `<h3>Serviços e equipamentos</h3>${tags(p.servicos)}` : ''}
    ${p.cirurgias.length ? `<h3>Cirurgias que realiza</h3>${tags(p.cirurgias)}` : ''}
    ${p.titulo ? `<h3>Título de especialista</h3><div>${esc(p.titulo)}</div>` : ''}
    ${p.areas.length ? `<h3>Especialidades</h3>${tags(p.areas)}` : ''}
    ${p.categoria === 'vet' ? Object.entries(PROCEDIMENTOS).filter(([a]) => p.areas.includes(a)).map(([a, l]) => {
      const faz = l.filter(x => (p.procedimentos || []).includes(x));
      return faz.length ? `<h3>${a}: exames e procedimentos</h3>${tags(faz)}` : '';
    }).join('') : ''}
    ${p.atende?.length ? `<h3>Atendimento especializado</h3>${tags(p.atende)}` : ''}
    ${p.local ? `<div>Local fixo: <b>${esc(p.local)}</b></div>` : ''}
    ${p.cursosDetalhados?.length ? `<h3>Especializações e cursos</h3>${p.cursosDetalhados.map(c => `<div class="item"><b>${esc(c.nome)}</b><div class="sub">${esc([c.tipo, c.instituicao, c.data].filter(Boolean).join(' · '))}</div></div>`).join('')}` : ''}
    ${p.oferece?.length ? `<h3>Serviços que presta</h3>${tags(p.oferece)}` : ''}
    ${p.plantao?.length ? `<h3>No plantão clínico, realiza</h3>${tags(p.plantao)}` : ''}
    ${p.extras?.length ? `<h3>Serviços extras</h3>${tags(p.extras)}` : ''}
    ${p.cursos.length || p.outrosCursos ? `<h3>Cursos</h3>${tags(p.cursos)}<div>${esc(p.outrosCursos)}</div>` : ''}
    ${p.crmv ? `<h3>Registro</h3><div>CRMV-${esc(p.crmvUf)} ${esc(p.crmv)}</div>` : ''}
    ${p.faculdade ? `<h3>Formação</h3><div>${esc(p.faculdade)} ${p.semestre ? '· ' + esc(p.semestre) + ' semestre' : ''}${p.anoFormacao ? '· formado(a) em ' + esc(p.anoFormacao) : ''}</div>` : ''}
    ${p.habilidades?.length ? `<h3>Banho e tosa</h3>${tags(p.habilidades)}` : ''}`}
    ${fotos.length ? `<h3>Fotos</h3>${galeriaHtml(fotos)}` : ''}
    ${acao}<button class="largo perigo" id="denunciar">Denunciar</button>`);
  $('voltar').onclick = () => ir('perto');
  if ($('ver')) $('ver').onclick = () => ir('pedidos');
  if ($('pedir')) $('pedir').onclick = () => tentar(async () => {
    await db.gravar('pedidos', `${eu.uid}_${id}`, { de: eu.uid, para: id, deNome: completo(meu), paraNome: completo(p), status: 'pendente', criado: Date.now() });
    await telaPerfil(id); aviso('Pedido enviado.');
  });
  $('denunciar').onclick = () => tentar(async () => {
    const motivo = prompt('O que aconteceu?');
    if (!motivo?.trim()) return;
    await db.criar('denuncias', { de: eu.uid, alvo: id, alvoNome: completo(p), motivo: motivo.trim().slice(0, 500), criado: Date.now() });
    aviso('Denúncia enviada à administração.');
  });
}

async function telaPedidos() {
  if (!meu) return moldura('Contatos', '<p class="vazio">Crie seu perfil primeiro.</p>');
  const rec = await db.listar('pedidos', 'para', eu.uid), env = await db.listar('pedidos', 'de', eu.uid);
  const bloco = async (x, outro, nome, recebido) => `<div class="item"><b>${esc(nome)}</b> <span class="sub">· ${x.status}</span>
    ${x.status === 'aceito' ? await blocoContato(outro) : ''}
    ${recebido ? `<div class="acoes">${x.status !== 'aceito' ? `<button class="pri" data-id="${esc(x.id)}" data-s="aceito">Aceitar</button>` : ''}
      ${x.status !== 'recusado' ? `<button data-id="${esc(x.id)}" data-s="recusado">${x.status === 'aceito' ? 'Revogar acesso' : 'Recusar'}</button>` : ''}</div>` : ''}</div>`;
  const r = await Promise.all(rec.map(x => bloco(x, x.de, x.deNome, true)));
  const e = await Promise.all(env.map(x => bloco(x, x.para, x.paraNome, false)));
  moldura('Contatos', `<h3>Recebidos</h3>${r.join('') || '<p class="sub">Nenhum pedido.</p>'}
    <h3>Enviados</h3>${e.join('') || '<p class="sub">Nenhum pedido.</p>'}
    <p class="sub">Ao aceitar, vocês dois passam a ver o contato um do outro.</p>`);
  $('tela').querySelectorAll('[data-s]').forEach(b => b.onclick = () => tentar(async () => {
    await db.mudar('pedidos', b.dataset.id, { status: b.dataset.s }); await telaPedidos();
  }));
}

async function telaEu() {
  if (meu?.status === 'bloqueado') return moldura('Meu perfil', '<p class="vazio">Seu acesso foi suspenso.</p>');
  const p = meu || { nome: '', sobrenome: '', pronome: '', categoria: 'vet', funcoes: [], cidade: 'Fortaleza', uf: 'CE', bio: '', areas: [], atende: [], local: '', formacao: [], detalheFormacao: '',
    titulo: '', procedimentos: [], contrato: '', contratos: {}, horas: 0, vagas: [], h24: '', detalheVagas: '', endereco: '', habilidades: [], cirurgias: [], cursos: [], cidades: [], bairros: [], outrosBairros: '', servicos: [], outrosCursos: '', urgencia: '', internacao: '', crmv: '',
    faculdade: '', semestre: '', disponibilidade: [], experiencia: 0, foto: '', crmvUf: 'CE', anoFormacao: 0, cursosDetalhados: [], oferece: [], extras: [], plantao: [] };
  const c = await db.ler('contatos', eu.uid) || {};
  let foto = p.foto;
  const doc = await db.ler('documentos', eu.uid) || {};
  const editaDados = meu?.status !== 'aprovado';
  let fotoDoc = doc.foto || '';
  let fotos = await lerGaleria(eu.uid);
  const fotosAntes = JSON.stringify(fotos);
  const chips = (nome, lista, sel) => `<div class="chips">${lista.map(x =>
    `<label><input type="checkbox" name="${nome}" value="${esc(x)}" ${sel.includes(x) ? 'checked' : ''}>${esc(x)}</label>`).join('')}</div>`;
  const campo = (id, rotulo, v, attr = '') => `<label>${rotulo}<input id="${id}" value="${esc(v)}" ${attr}></label>`;
  const status = { pendente: 'Em análise', aprovado: 'Aprovado' }[meu?.status] || 'Novo';
  const escolha = (id, rotulo, v, lista) => `<label>${rotulo}<select id="${id}">${lista.map(([k, t]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
  const sn = [['', 'Prefiro não informar'], ['sim', 'Sim'], ['nao', 'Não']];
  const sec = (titulo, corpo, cls = '', aberta = false) => `<details class="sec ${cls}" ${aberta ? 'open' : ''}><summary>${titulo}</summary><div class="corpo">${corpo}</div></details>`;
  const privados = editaDados ? `<p class="sub">Só a administração vê estes dados.</p>
    ${campo('cpf', 'CPF', doc.cpf || '', 'required inputmode="numeric" maxlength="14"')}
    ${campo('rg', 'RG (se tiver)', doc.rg || '', 'maxlength="20"')}
    ${campo('nascimento', 'Data de nascimento', doc.nascimento || '', 'type="date" required')}
    ${campo('telefone', 'Telefone de contato', doc.telefone || '', 'type="tel" required maxlength="20"')}
    <div id="so-emp-doc">${campo('cnpj', 'CNPJ', doc.cnpj || '', 'maxlength="18"')}
      ${campo('responsavel', 'Nome do responsável (dono dos dados acima)', doc.responsavel || '', 'maxlength="100"')}</div>
    <label>Foto de um documento com foto (RG, CNH ou carteira do CRMV)<input id="arqdoc" type="file" accept="image/*"></label>
    <p class="sub" id="docok">${fotoDoc ? '✓ Documento anexado' : meu ? '' : 'Obrigatório'}</p>`
    : '<p class="sub">Seus dados foram conferidos. Para alterar CPF, RG ou nascimento, fale com a administração.</p>';
  moldura(meu ? 'Meu perfil' : 'Cadastro', `<form id="form">${meu ? `<span class="tag">${status}</span>` : ''}
    ${meu?.status === 'pendente' ? `<div class="item destaque"><b>Cadastro enviado.</b> ${PRAZO}</div>` : ''}
    ${sec('Dados pessoais', `${escolha('categoria', 'Categoria', p.categoria, Object.entries(CAT))}
      <div class="so-vet">${escolha('pronome', 'Tratamento', p.pronome || 'Dr.', [['Dr.', 'Dr.'], ['Dra.', 'Dra.']])}</div>
      ${campo('nome', 'Nome', p.nome, 'required minlength="2" maxlength="80"')}
      <div class="so-pessoa">${campo('sobrenome', 'Sobrenome completo', p.sobrenome, 'required minlength="2" maxlength="60"')}</div>
      <div class="so-vet">${escolha('crmvUf', 'CRMV: estado', p.crmvUf || 'CE', UFS.map(u => [u, u]))}
        ${campo('crmv', 'CRMV: número', p.crmv, 'maxlength="20" inputmode="numeric"')}
        ${campo('faculdadeVet', 'Faculdade onde se formou', p.categoria === 'vet' ? p.faculdade : '', 'maxlength="100"')}
        ${campo('anoFormacao', 'Ano de formação', p.anoFormacao || '', 'type="number" min="1950" max="2030"')}</div>
      <div id="so-est">${campo('faculdade', 'Faculdade ou curso', p.faculdade, 'maxlength="100"')}
        ${campo('semestre', 'Semestre', p.semestre, 'maxlength="20"')}</div>`, '', !meu)}
    ${sec('Documento (privado)', privados)}
    ${sec('Apresentação e fotos', `<div id="previa">${fotoHtml(p, 'grande')}</div>
      <div class="centro"><label class="btn">Foto de perfil<input id="arq" type="file" accept="image/*" hidden></label></div>
      <label>Breve descrição<textarea id="bio" rows="3" maxlength="500">${esc(p.bio)}</textarea></label>
      <h3>Minhas fotos (até 3, opcional)</h3><div id="minhas"></div>
      <label class="btn">Adicionar foto<input id="arq2" type="file" accept="image/*" hidden></label>`)}
    ${sec('Vagas abertas', `<p class="sub">Marque a vaga e escolha o tipo de contratação.</p>
      <div class="chips">${VAGAS.map((v, i) => `<label><input type="checkbox" name="vagas" value="${esc(v)}" ${p.vagas?.includes(v) ? 'checked' : ''}>${esc(v)}</label>
        <div class="contrato" data-vaga="${i}">${v === ESTAGIO ? '<p class="sub">Contrato de estágio</p>'
          : `<select id="ct${i}" aria-label="Contratação para ${esc(v)}">${Object.entries(CONTRATOS).map(([k, t]) => `<option value="${k}" ${(p.contratos?.[v] || 'Indiferente') === k ? 'selected' : ''}>${t}</option>`).join('')}</select>`}</div>`).join('')}</div>
      <label>Detalhes das vagas<textarea id="detalheVagas" rows="3" maxlength="600">${esc(p.detalheVagas || '')}</textarea></label>
      ${escolha('h24', 'Atendimento 24 horas?', p.h24 || '', [['', 'Não'], ['sim', 'Sim']])}
      ${campo('endereco', 'Endereço ou bairro da empresa', p.endereco || '', 'maxlength="150"')}`, 'so-emp')}
    ${sec('Banho e tosa', chips('habilidades', TOSA, p.habilidades || []), 'so-banho')}
    ${sec('Tipo de vaga', chips('funcoes', FUNCOES, p.funcoes) + `<div id="so-cir"><h3>Cirurgias que realiza</h3>${chips('cirurgias', CIRURGIAS, p.cirurgias)}</div>`, 'so-vet')}
    ${sec('Especialidades', `<p class="sub">Escolha até 8.</p>${chips('areas', AREAS, p.areas)}
      ${Object.entries(PROCEDIMENTOS).map(([a, l]) => `<div class="procs" data-area="${a}"><h3>${a}: o que você realiza</h3>${chips('procedimentos', l, p.procedimentos || [])}</div>`).join('')}
      <h3>Atendimento especializado</h3>${chips('atende', ATENDE, p.atende || [])}
      <div id="so-local">${campo('local', 'Nome da clínica ou hospital', p.local || '', 'maxlength="120"')}</div>
      ${campo('titulo', 'Título de especialista reconhecido pelo CFMV (se tiver)', p.titulo, 'maxlength="80"')}`, 'so-vet')}
    ${sec('Ultrassom e raio-X', chips('servicos', SERVICOS.filter(x => !x.startsWith('Anestesia')), p.servicos || []), 'so-vet')}
    ${sec('Anestesia', `<p class="sub">Material próprio inclui bomba e equipamento de anestesia.</p>${chips('servicos', SERVICOS.filter(x => x.startsWith('Anestesia')), p.servicos || [])}`, 'so-vet')}
    ${sec('Especializações e cursos', `<p class="sub">Pós, residência, mestrado, doutorado, pós-doc e extensão.</p><div id="lista-cursos"></div>
      <button type="button" class="largo" id="mais-curso">+ Adicionar curso</button>`, 'so-vet')}
    ${sec('Serviços que presto', chips('oferece', OFERECE, p.oferece || []), 'so-vet')}
    <div id="so-plantao">${sec('Plantonista clínico: o que sei fazer', chips('plantao', PLANTAO, p.plantao || []))}</div>
    ${sec('Serviços extras', chips('extras', EXTRAS, p.extras || []), 'so-vet')}
    <div id="so-interesse">${sec('Áreas de interesse', chips('interesses', AREAS, p.areas))}</div>
    <div class="so-pessoa">${sec('Cursos', chips('cursos', CURSOS, p.cursos) + campo('outrosCursos', 'Outros cursos', p.outrosCursos, 'maxlength="200"'))}
    ${sec('Experiência', `${campo('experiencia', 'Anos de experiência', p.experiencia, 'type="number" min="0" max="70"')}
      ${escolha('urgencia', 'Urgência e emergência?', p.urgencia, sn)}${escolha('internacao', 'Internação?', p.internacao, sn)}`)}
    <div id="so-contrato">${sec('Tipo de contratação', escolha('contrato', 'Qual você aceita? (opcional)', p.contrato || '', [['', 'Prefiro não informar'], ...Object.entries(CONTRATOS)]))}</div>
    <div id="so-estagio">${sec('Contrato de estágio', `<p class="sub">A contratação é por contrato de estágio.</p>${campo('horas', 'Horas disponíveis por semana', p.horas || '', 'type="number" min="1" max="40" inputmode="numeric"')}`)}</div>
    ${sec('Horários', `<p class="sub">${HORARIO}</p>${chips('disp', DISP, p.disponibilidade)}`)}
    </div>
    ${sec('Localização', `${campo('cidade', 'Cidade', p.cidade, 'required maxlength="60"')}
      ${campo('uf', 'UF', p.uf, 'required maxlength="2"')}
      <div class="so-pessoa"><h3>Cidades onde atende</h3>${chips('cidades', CIDADES, p.cidades || [])}
      ${sec('Bairros onde atende', `<p class="sub">Volante: marque só aonde você realmente vai.</p>${chips('bairros', BAIRROS, p.bairros || [])}`)}
      ${campo('outrosBairros', 'Outros bairros ou regiões', p.outrosBairros || '', 'maxlength="300"')}</div>`)}
    ${sec('Contato', `${campo('whatsapp', 'WhatsApp com DDD', c.whatsapp || '', 'type="tel" maxlength="20"')}
      <label class="marca"><input id="publico" type="checkbox" ${c.publico ? 'checked' : ''}> Mostrar meu WhatsApp e e-mail a todos os membros aprovados.</label>`)}
    ${meu ? '' : sec('Termos (obrigatório)', `<h3>Responsabilidade</h3><p class="sub">${TERMO_RESP}</p>
      <p class="sub so-emp">${TERMO_EMP}</p>
      <label class="marca"><input id="t1" type="checkbox" required> Li, compreendi e aceito o termo de responsabilidade.</label>
      <h3>Proteção de dados (LGPD)</h3><p class="sub">${esc(TERMO_LGPD)}</p>
      <label class="marca"><input id="t2" type="checkbox" required> Li, compreendi e autorizo o uso dos meus dados.</label>`)}
    <button class="pri largo">${meu ? 'Salvar' : 'Enviar cadastro'}</button>
    ${meu ? '<p class="sub">Mudar nome, tratamento, fotos, categoria, CRMV, título ou faculdade envia o perfil para nova análise.</p>' : ''}
    <button type="button" class="largo" id="sair">Sair</button>
    ${meu ? '<button type="button" class="largo perigo" id="excluir">Excluir meu perfil</button>' : ''}</form>`);
  // campo obrigatório dentro de seção fechada: abre a seção para a pessoa ver
  $('form').addEventListener('invalid', e => { for (let d = e.target.closest('details'); d; d = d.parentElement.closest('details')) d.open = true; }, true);
  if ($('arqdoc')) $('arqdoc').onchange = e => tentar(async () => {
    if (!e.target.files[0]) return;
    const f = await reduzirFoto(e.target.files[0], 1000, false);
    if (f.length >= 400000) return aviso('Imagem grande demais. Tire a foto mais de perto.');
    fotoDoc = f; $('docok').textContent = '✓ Documento anexado';
  });
  const ajustar = () => {
    const cat = $('categoria').value;
    document.querySelectorAll('.so-vet').forEach(x => x.hidden = cat !== 'vet');
    $('so-est').hidden = cat !== 'est';
    $('so-interesse').hidden = !['est', 'aux'].includes(cat);
    for (const [cls, ver] of [['so-emp', cat === 'emp'], ['so-banho', cat === 'banho'], ['so-pessoa', cat !== 'emp']])
      document.querySelectorAll('.' + cls).forEach(x => x.hidden = !ver);
    $('sobrenome').required = cat !== 'emp';
    $('so-plantao').hidden = cat !== 'vet' || !document.querySelector('[name="funcoes"][value="Plantonista"]').checked;
    document.querySelectorAll('.procs').forEach(x => x.hidden = !document.querySelector(`[name="areas"][value="${x.dataset.area}"]`).checked);
    $('so-contrato').hidden = cat === 'est' || cat === 'emp';
    $('so-estagio').hidden = cat !== 'est';
    const marcadas = [...document.querySelectorAll('[name="vagas"]')];
    document.querySelectorAll('.contrato').forEach(x => x.hidden = !marcadas[x.dataset.vaga].checked);
    $('nome').parentElement.firstChild.textContent = cat === 'emp' ? 'Nome da empresa' : 'Nome';
    if ($('so-emp-doc')) $('so-emp-doc').hidden = cat !== 'emp';
    $('so-local').hidden = !document.querySelector('[value="Local fixo"]').checked;
    $('so-cir').hidden = !document.querySelector('[value="Cirurgião(ã)"]').checked;
  };
  $('form').onchange = e => {
    // o mesmo exame pode aparecer em duas especialidades: marcar numa marca na outra
    if (e.target.name === 'procedimentos')
      document.querySelectorAll('[name="procedimentos"]').forEach(x => { if (x.value === e.target.value) x.checked = e.target.checked; });
    ajustar();
  };
  ajustar();
  const cursosDet = (p.cursosDetalhados || []).map(c => ({ ...c }));
  const desenharCursos = () => {
    const entrada = (i, k, rotulo, max) => `<label>${rotulo}<input data-i="${i}" data-k="${k}" maxlength="${max}" value="${esc(cursosDet[i][k])}"></label>`;
    $('lista-cursos').innerHTML = cursosDet.map((c, i) => `<div class="item"><label>Tipo<select data-i="${i}" data-k="tipo">${TIPOS_CURSO.map(t => `<option ${t === c.tipo ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      ${entrada(i, 'nome', 'Em quê', 100)}${entrada(i, 'instituicao', 'Instituição', 100)}${entrada(i, 'data', 'Ano de conclusão (ou "cursando")', 20)}
      <button type="button" class="largo perigo" data-tira="${i}">Remover</button></div>`).join('');
    $('lista-cursos').querySelectorAll('[data-k]').forEach(x => x.oninput = () => cursosDet[x.dataset.i][x.dataset.k] = x.value);
    $('lista-cursos').querySelectorAll('[data-tira]').forEach(b => b.onclick = () => { cursosDet.splice(+b.dataset.tira, 1); desenharCursos(); });
  };
  desenharCursos();
  $('mais-curso').onclick = () => {
    if (cursosDet.length >= 8) return aviso('São no máximo 8 cursos.');
    cursosDet.push({ tipo: TIPOS_CURSO[0], nome: '', instituicao: '', data: '' }); desenharCursos();
  };
  const desenharFotos = () => {
    $('minhas').innerHTML = galeriaHtml(fotos) + fotos.map((_, i) => `<button type="button" data-i="${i}">Remover foto ${i + 1}</button>`).join(' ');
    $('minhas').querySelectorAll('[data-i]').forEach(b => b.onclick = () => { fotos.splice(+b.dataset.i, 1); desenharFotos(); });
  };
  desenharFotos();
  $('arq2').onchange = e => tentar(async () => {
    const arq = e.target.files[0]; e.target.value = '';
    if (!arq) return;
    if (fotos.length >= 3) return aviso('São no máximo 3 fotos.');
    const f = await reduzirFoto(arq, 700, false);
    if (f.length >= 250000) return aviso('Essa foto ficou grande demais. Escolha outra.');
    fotos.push(f); desenharFotos();
  });
  $('arq').onchange = e => tentar(async () => {
    if (!e.target.files[0]) return;
    foto = await reduzirFoto(e.target.files[0]); $('previa').innerHTML = fotoHtml({ foto }, 'grande');
  });
  $('sair').onclick = () => tentar(() => db.sair());
  if (meu) $('excluir').onclick = () => tentar(async () => {
    if (!confirm('Excluir seu perfil e contato? Não dá para desfazer.')) return;
    for (const x of await db.listar('pedidos', 'de', eu.uid)) if (x.status !== 'recusado') await db.apagar('pedidos', x.id);
    for (const x of await db.listar('pedidos', 'para', eu.uid)) if (x.status !== 'recusado') await db.apagar('pedidos', x.id);
    await db.apagar('documentos', eu.uid); await db.apagar('galerias', eu.uid); await db.apagar('contatos', eu.uid); await db.apagar('profiles', eu.uid);
    meu = null; await telaEu(); aviso('Perfil excluído.');
  });
  $('form').onsubmit = e => {
    e.preventDefault();
    tentar(async () => {
      const marc = n => [...document.querySelectorAll(`[name="${n}"]:checked`)].map(x => x.value);
      const v = id => $(id).value.trim(), cat = v('categoria');
      if (marc(v('categoria') === 'vet' ? 'areas' : 'interesses').length > 8) return aviso('Escolha no máximo 8 áreas.');
      const emp = cat === 'emp', vet = cat === 'vet', funcoes = vet ? marc('funcoes') : [];
      const contratos = {};
      if (emp) VAGAS.forEach((n, i) => { if (n !== ESTAGIO && marc('vagas').includes(n)) contratos[n] = v('ct' + i); });
      const procedimentos = vet ? [...new Set(Object.entries(PROCEDIMENTOS).filter(([a]) => marc('areas').includes(a))
        .flatMap(([, l]) => l.filter(x => marc('procedimentos').includes(x))))] : [];
      const novo = { procedimentos, contratos, contrato: emp || cat === 'est' ? '' : v('contrato'),
        horas: cat === 'est' ? Math.min(40, Math.max(0, parseInt(v('horas')) || 0)) : 0, vagas: emp ? marc('vagas') : [], h24: emp ? v('h24') : '', detalheVagas: emp ? v('detalheVagas') : '',
        endereco: emp ? v('endereco') : '', habilidades: cat === 'banho' ? marc('habilidades') : [], cidades: marc('cidades'), bairros: marc('bairros'), outrosBairros: v('outrosBairros'),
        servicos: vet ? marc('servicos') : [], nome: v('nome'), sobrenome: v('sobrenome'), pronome: vet ? v('pronome') : '', categoria: cat, funcoes,
        cidade: v('cidade'), uf: v('uf').toUpperCase(), bio: v('bio'), areas: marc(vet ? 'areas' : 'interesses'),
        atende: vet ? marc('atende') : [], local: vet && marc('atende').includes('Local fixo') ? v('local') : '',
        formacao: [], detalheFormacao: '', crmvUf: vet ? v('crmvUf') : '', anoFormacao: vet ? Math.round(+v('anoFormacao')) || 0 : 0,
        cursosDetalhados: vet ? cursosDet.filter(x => x.nome.trim()) : [], oferece: vet ? marc('oferece') : [], extras: vet ? marc('extras') : [],
        plantao: vet && funcoes.includes('Plantonista') ? marc('plantao') : [],
        cirurgias: funcoes.includes('Cirurgião(ã)') ? marc('cirurgias') : [], cursos: marc('cursos'), outrosCursos: v('outrosCursos'),
        urgencia: v('urgencia'), internacao: v('internacao'), disponibilidade: marc('disp'),
        titulo: vet ? v('titulo') : '', crmv: vet ? v('crmv') : '',
        faculdade: cat === 'est' ? v('faculdade') : vet ? v('faculdadeVet') : '', semestre: cat === 'est' ? v('semestre') : '',
        experiencia: Math.min(70, Math.max(0, parseInt(v('experiencia')) || 0)), foto, atualizado: Date.now() };
      if (emp) Object.assign(novo, { sobrenome: '', cidades: [], bairros: [], outrosBairros: '', cursos: [], outrosCursos: '',
        areas: [], disponibilidade: [], experiencia: 0, urgencia: '', internacao: '' });
      if (vet && !novo.crmv) return aviso('Informe o CRMV.');
      if (vet && (!novo.faculdade || novo.anoFormacao < 1950 || novo.anoFormacao > 2030)) return aviso('Informe a faculdade e o ano de formação.');
      if (vet && !funcoes.length && !novo.atende.length && !novo.servicos.length) return aviso('Marque o tipo de vaga, atendimento ou serviço.');
      if (novo.atende.includes('Local fixo') && !novo.local) return aviso('Informe o nome da clínica ou hospital.');
      if (funcoes.includes('Cirurgião(ã)') && !novo.cirurgias.length) return aviso('Marque as cirurgias que realiza.');
      if (cat === 'est' && !novo.faculdade) return aviso('Informe a faculdade ou curso.');
      const mudou = !meu || ['nome','sobrenome','pronome','categoria','crmv','crmvUf','anoFormacao','titulo','faculdade','foto'].some(k => meu[k] !== novo[k]);
      const mudouFotos = JSON.stringify(fotos) !== fotosAntes;
      novo.status = mudou || mudouFotos ? 'pendente' : meu.status;
      if (editaDados) {
        if (emp && !cnpjValido(v('cnpj'))) return aviso('CNPJ inválido.');
        if (emp && !v('responsavel')) return aviso('Informe o responsável pela empresa.');
        if (!cpfValido(v('cpf'))) return aviso('CPF inválido.');
        if (!(idade(v('nascimento')) >= 18)) return aviso('O cadastro é só para maiores de 18 anos.');
        if (!meu && !fotoDoc) return aviso('Anexe a foto do documento.');
        await db.gravar('documentos', eu.uid, { cnpj: emp ? v('cnpj') : '', responsavel: emp ? v('responsavel') : '', cpf: v('cpf'), rg: v('rg'), nascimento: v('nascimento'), telefone: v('telefone'),
          foto: fotoDoc, aceite: doc.aceite || Date.now() });
      }
      await db.gravar('contatos', eu.uid, { whatsapp: v('whatsapp'), email: eu.email, publico: $('publico').checked });
      await db.gravar('profiles', eu.uid, novo);
      if (mudouFotos) await db.gravar('galerias', eu.uid, { fotos });
      meu = novo; await telaEu(); aviso(mudou || mudouFotos ? `Enviado! ${PRAZO}` : 'Perfil salvo.');
    });
  };
}

async function blocoDocumento(uid) {
  const d = await db.ler('documentos', uid);
  if (!d) return '';
  return `<div>${d.cnpj ? 'CNPJ: ' + esc(d.cnpj) + '<br>Responsável: ' + esc(d.responsavel) + '<br>' : ''}CPF: ${esc(d.cpf)}${d.rg ? ' · RG: ' + esc(d.rg) : ''}<br>Nascimento: ${esc(d.nascimento.split('-').reverse().join('/'))} · Tel.: ${esc(d.telefone)}</div>`
    + (FOTO_OK.test(d.foto || '') ? `<img class="doc" src="${d.foto}" alt="Documento enviado">` : '');
}

async function telaAdmin() {
  const todos = await db.listar('profiles'), den = await db.listar('denuncias');
  todos.sort((a, b) => (a.status === 'pendente' ? 0 : 1) - (b.status === 'pendente' ? 0 : 1) || completo(a).localeCompare(completo(b)));
  const itens = await Promise.all(todos.map(async p => `<div class="item">
    <b>${esc(titulado(p))}</b> <span class="sub">· ${CAT[p.categoria]} · ${p.status}</span>
    <div class="sub">${esc(p.cidade)}/${esc(p.uf)}${p.crmv ? ' · CRMV-' + esc(p.crmvUf) + ' ' + esc(p.crmv) : ''}${p.titulo ? ' · Especialista: ' + esc(p.titulo) : ''}${p.faculdade ? ' · ' + esc(p.faculdade) : ''}</div>
    ${p.status === 'pendente' ? await blocoDocumento(p.id) + fotoHtml(p, 'grande') + galeriaHtml(await lerGaleria(p.id)) + await blocoContato(p.id) : ''}
    <div class="acoes">${p.status !== 'aprovado' ? `<button class="pri" data-id="${esc(p.id)}" data-s="aprovado">Aprovar</button>` : ''}
    ${p.status !== 'bloqueado' ? `<button class="perigo" data-id="${esc(p.id)}" data-s="bloqueado">Bloquear</button>` : ''}</div></div>`));
  moldura('Aprovar acessos', `${itens.join('') || '<p class="vazio">Nenhum cadastro ainda.</p>'}
    <h3>Denúncias</h3>${den.map(d => `<div class="item"><b>${esc(d.alvoNome)}</b><div>${esc(d.motivo)}</div>
      <div class="acoes"><button data-den="${esc(d.id)}">Arquivar</button></div></div>`).join('') || '<p class="sub">Nenhuma.</p>'}`);
  $('tela').querySelectorAll('[data-s]').forEach(b => b.onclick = () => tentar(async () => {
    await db.mudar('profiles', b.dataset.id, { status: b.dataset.s });
    // depois de aprovado, a foto do documento não é mais guardada
    if (b.dataset.s === 'aprovado' && await db.ler('documentos', b.dataset.id)) await db.mudar('documentos', b.dataset.id, { foto: '' });
    if (b.dataset.id === eu.uid) meu.status = b.dataset.s;
    await telaAdmin();
  }));
  $('tela').querySelectorAll('[data-den]').forEach(b => b.onclick = () => tentar(async () => {
    await db.apagar('denuncias', b.dataset.den); await telaAdmin();
  }));
}

/* ---------- início ---------- */
async function iniciar(usuario) {
  eu = usuario; meu = null; souAdmin = false;
  if (!eu) return telaLogin();
  meu = await db.ler('profiles', eu.uid);
  souAdmin = DEMO ? eu.uid === 'demo' : !!(await db.ler('admins', eu.uid));
  ir(meu ? 'menu' : 'eu');
}

tentar(async () => {
  document.title = NOME_DO_SITE;
  if (DEMO) { db = bancoDemo(); return iniciar(null); }
  db = await bancoFirebase();
  db.observar(u => tentar(() => iniciar(u && { uid: u.uid, email: u.email })));
});
