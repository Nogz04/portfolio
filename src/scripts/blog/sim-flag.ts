import { gsap } from 'gsap';
import { montaSim, VERDE, VERMELHO } from './sim-base';

const BOLA_OFF = 84, BOLA_ON = 156;

export function initFlag() {
  document.querySelectorAll<HTMLElement>('[data-sim="flag"]:not([data-ok])').forEach((raiz) => {
    const svg = raiz.querySelector('svg')!;
    const q = <T extends Element>(s: string) => svg.querySelector<T>(s)!;
    const dots = Array.from(svg.querySelectorAll<SVGCircleElement>('.dot'));
    const bola = q<SVGCircleElement>('.sw-bola');
    const trilho = q<SVGRectElement>('.sw-trilho');
    const flagTxt = q<SVGTextElement>('.flagtxt');
    const pct = q<SVGTextElement>('.pct');
    const dep = q<SVGTextElement>('.dep');
    const codigo = q<SVGGElement>('.codigo');

    montaSim(raiz, {
      limpar() {
        dots.forEach((d) => d.classList.remove('on'));
        gsap.set(bola, { attr: { cx: BOLA_OFF } });
        trilho.classList.remove('on');
        flagTxt.textContent = 'DESLIGADA';
        flagTxt.style.fill = '';
        pct.textContent = '0%';
        pct.style.fill = '';
        dep.textContent = '0';
        dep.style.fill = '';
      },
      async rodar(c) {
        const { dur, espera, anima, passo, pulso, contar, resultado, aviso, semAviso } = c;
        let ligadas = 0;
        const chave = (ligada: boolean) => {
          trilho.classList.toggle('on', ligada);
          return anima(gsap.to(bola, { attr: { cx: ligada ? BOLA_ON : BOLA_OFF }, duration: dur(0.5), ease: 'power2.inOut' }));
        };
        // acende (ou apaga) bolinhas até chegar em "alvo", uma por vez, atualizando o percentual
        const ate = async (alvo: number) => {
          const passoDot = alvo > ligadas ? 1 : -1;
          const de = ligadas * 5;
          contar(pct, de, alvo * 5, alvo === 0 ? '' : 'var(--color-accent)', (n) => `${Math.round(n)}%`);
          while (ligadas !== alvo) {
            if (passoDot > 0) dots[ligadas].classList.add('on'); else dots[ligadas - 1].classList.remove('on');
            ligadas += passoDot;
            await espera(passoDot > 0 ? 0.16 : 0.07);
          }
        };

        await espera(0.3);

        passo(1, 'Deploy: o código novo sobe para produção, mas a flag está DESLIGADA. Todo mundo continua vendo a versão antiga. Subir o código não é lançar a função.');
        pulso(codigo);
        contar(dep, 0, 1, VERDE);
        await espera(2.6);

        passo(2, 'Release gradual, parte 1: liga a flag para 5% dos usuários (a equipe interna). Só quem está nesse grupo vê a novidade.');
        await chave(true);
        flagTxt.textContent = 'LIGADA · 5%';
        flagTxt.style.fill = VERDE;
        await ate(1);
        await espera(2);

        passo(3, 'Release gradual, parte 2: nada quebrou? Sobe para 25%. É só mudar a porcentagem da flag, sem deploy.');
        flagTxt.textContent = 'LIGADA · 25%';
        await ate(5);
        await espera(2);

        passo(4, 'Release completo: 100% dos usuários na versão nova. O código velho ainda existe, só que ninguém passa por ele.');
        flagTxt.textContent = 'LIGADA · 100%';
        await ate(20);
        await espera(2);

        passo(5, 'Deu problema? Desliga a flag. Todos voltam para a versão antiga em segundos, sem novo deploy. O contador de deploys continua em 1.');
        aviso('⚠ bug encontrado');
        pulso(codigo, VERMELHO);
        await espera(1.2);
        semAviso();
        await chave(false);
        flagTxt.textContent = 'DESLIGADA';
        flagTxt.style.fill = VERMELHO;
        await ate(0);
        pulso(codigo, VERDE);
        await espera(1.4);
        resultado('✓ 1 deploy · liberou aos poucos e voltou atrás em segundos', true);
      },
    });
  });
}
