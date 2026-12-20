import { gsap } from 'gsap';
import { montaSim, VERDE, VERMELHO } from './sim-base';

// Posições das pontas dos nós (cliente, porteiro, API) para os pacotes viajarem entre eles.
const CLI_D = 150, POR_E = 315, POR_D = 445, API_E = 610;
const REQ_Y = 85, RESP_Y = 135, FOLGA = 10;

export function initLogin() {
  document.querySelectorAll<HTMLElement>('[data-sim="login"]:not([data-ok])').forEach((raiz) => {
    const svg = raiz.querySelector('svg')!;
    const q = <T extends Element>(s: string) => svg.querySelector<T>(s)!;
    const hash = q<SVGTextElement>('.hash');
    const semToken = q<SVGTextElement>('.sem-token');
    const jwt = q<SVGGElement>('.jwt');
    const segs = Array.from(svg.querySelectorAll<SVGGElement>('.jwt .seg'));
    const cod = q<SVGTextElement>('.cod');
    const por = q<SVGGElement>('.por');
    const api = q<SVGGElement>('.api');

    montaSim(raiz, {
      limpar() {
        hash.textContent = 'sem senha ainda';
        hash.style.opacity = '1';
        gsap.set(hash, { clearProps: 'transform' });
        semToken.style.opacity = '1';
        gsap.set(jwt, { opacity: 0 });
        cod.textContent = '-';
        cod.style.fill = '';
      },
      async rodar(c) {
        const { dur, espera, anima, passo, pulso, pacote, resultado, aviso, semAviso } = c;
        const voa = (g: Element, x: number, s = 1.1) => anima(gsap.to(g, { x, duration: dur(s), ease: 'power2.inOut' }));
        // viagens do pacote entre os nós
        const idaPorteiro = async (txt: string, larg: number, cor?: string) => {
          const g = pacote('req', txt, CLI_D + FOLGA + larg / 2, REQ_Y, larg, cor);
          await voa(g, POR_E - FOLGA - larg / 2);
          g.remove();
        };
        const idaApi = async (txt: string, larg: number) => {
          const g = pacote('req', txt, POR_D + FOLGA + larg / 2, REQ_Y, larg);
          await voa(g, API_E - FOLGA - larg / 2);
          g.remove();
        };
        const voltaApi = async (txt: string, larg: number) => {
          const g = pacote('resp', txt, API_E - FOLGA - larg / 2, RESP_Y, larg);
          await voa(g, POR_D + FOLGA + larg / 2);
          g.remove();
        };
        const voltaCliente = async (txt: string, larg: number, cor?: string) => {
          const g = pacote('resp', txt, POR_E - FOLGA - larg / 2, RESP_Y, larg, cor);
          await voa(g, CLI_D + FOLGA + larg / 2);
          g.remove();
        };
        const codigo = (txt: string, cor: string) => {
          cod.textContent = txt;
          cod.style.fill = cor;
          gsap.fromTo(cod, { scale: 1.35 }, { scale: 1, duration: dur(0.8), ease: 'back.out(3)', clearProps: 'transform' });
        };

        await espera(0.3);

        passo(1, 'Cadastro: o cliente envia a senha "1234". O BCrypt a transforma em um hash com salt (um tempero aleatório). Só o hash vai para o banco, e ele não tem volta.');
        await idaPorteiro('senha: 1234', 118);
        pulso(por);
        await espera(0.5);
        hash.textContent = '$2a$10$N9qo8uLO…';
        gsap.fromTo(hash, { opacity: 0, scale: 0.6, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: dur(0.6), ease: 'back.out(2.5)' });
        await espera(2.2);

        passo(2, 'Login: o BCrypt confere a senha digitada com o hash. Se bater, a API emite um JWT: um crachá digital com header, payload e assinatura.');
        await idaPorteiro('login + senha', 128);
        pulso(por);
        await espera(0.6);
        const resp = voltaCliente('200 + JWT', 100);
        await espera(0.2);
        await resp;
        semToken.style.opacity = '0';
        gsap.set(jwt, { opacity: 1 });
        gsap.fromTo(segs, { opacity: 0, scale: 0.5, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: dur(0.5), stagger: dur(0.25), ease: 'back.out(2.5)' });
        codigo('200', VERDE);
        await espera(2.4);

        passo(3, 'Requisição com o crachá: o cliente envia o JWT no header "Authorization: Bearer". O porteiro confere a assinatura e libera a rota.');
        await idaPorteiro('Bearer eyJ…', 112);
        pulso(por);
        await espera(0.7);
        await idaApi('Bearer eyJ…', 112);
        pulso(api);
        await espera(0.4);
        await voltaApi('200', 66);
        await voltaCliente('200', 66);
        codigo('200', VERDE);
        await espera(1.6);

        passo(4, 'Sem token: o cliente chama a rota sem o crachá. O porteiro nem deixa a requisição chegar na API e responde 401 (sem login).');
        await idaPorteiro('sem token', 96);
        pulso(por, VERMELHO);
        await espera(0.5);
        aviso('✕ não autenticado');
        await voltaCliente('401', 66, VERMELHO);
        codigo('401', VERMELHO);
        await espera(1.6);

        passo(5, 'Sem permissão: o token é válido, mas é de um usuário comum chamando uma rota de administrador. O porteiro sabe quem é, mas não deixa passar: 403.');
        semAviso();
        await idaPorteiro('Bearer (user)', 120);
        pulso(por, VERMELHO);
        await espera(0.5);
        aviso('✕ sem permissão para /admin');
        await voltaCliente('403', 66, VERMELHO);
        codigo('403', VERMELHO);
        await espera(1.4);
        resultado('✓ BCrypt guarda · JWT identifica · Spring Security decide', true);
      },
    });
  });
}
