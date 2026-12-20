import { gsap } from 'gsap';
import { montaSim, VERDE, VERMELHO } from './sim-base';

export function initNMais1() {
  document.querySelectorAll<HTMLElement>('[data-sim="nmais1"]:not([data-ok])').forEach((raiz) => {
    const com = raiz.dataset.modo === 'com';
    const svg = raiz.querySelector('svg')!;
    const q = <T extends Element>(s: string) => svg.querySelector<T>(s)!;
    const celulas = Array.from(svg.querySelectorAll<SVGGElement>('.cel-g'));
    const rotPed = q<SVGTextElement>('.ped-rot');
    const carrega = (i: number) => { const g = celulas[i]; if (!g || g.classList.contains('ok')) return; g.classList.add('ok'); g.querySelector('text')!.textContent = '✓'; gsap.fromTo(g, { opacity: 0.4 }, { opacity: 1, duration: 0.3 }); };
    const qtd = q<SVGTextElement>('.qtd');
    const tempo = q<SVGTextElement>('.tempo');
    const app = q<SVGGElement>('.app');
    const bd = q<SVGGElement>('.bd');
    const ms = (n: number) => `${Math.round(n).toLocaleString('pt-BR')} ms`;

    montaSim(raiz, {
      limpar() {
        celulas.forEach((g) => { g.classList.remove('ok'); g.querySelector('text')!.textContent = '?'; });
        rotPed.textContent = 'cliente de cada pedido';
        qtd.textContent = '0';
        qtd.style.fill = '';
        tempo.textContent = '0 ms';
        tempo.style.fill = '';
      },
      async rodar(c) {
        const { dur, espera, anima, passo, pulso, pacote, contar, resultado, aviso } = c;
        const voa = (g: Element, x: number, s = 1.1) => anima(gsap.to(g, { x, duration: dur(s), ease: 'power2.inOut' }));

        await espera(0.3);

        if (com) {
          passo(1, 'O código usa select_related("cliente"). O Django monta uma única query, com JOIN, que pede os pedidos e o cliente de cada um de uma vez.');
          const req = pacote('req', 'SELECT … JOIN cliente', 250, 75, 190);
          await voa(req, 470, 1.3);
          req.remove();
          pulso(bd);
          contar(qtd, 0, 1, VERDE);
          contar(tempo, 0, 12, VERDE, ms);
          await espera(1.6);

          passo(2, 'O banco devolve tudo junto: 100 pedidos, cada um já com o seu cliente.');
          const resp = pacote('resp', '100 pedidos + clientes', 470, 135, 178);
          await voa(resp, 280, 1.3);
          resp.remove();
          pulso(app);
          celulas.forEach((_, i) => carrega(i));
          rotPed.textContent = 'todos os clientes vieram';
          await espera(2);

          passo(3, 'Ao mostrar o nome de cada cliente, o dado já está na memória: nenhuma query extra, seja com 100 ou com 10 mil pedidos.');
          await espera(1.8);
          resultado('✓ 1 query · 12 ms', true);
          return;
        }

        passo(1, 'A tela lista 100 pedidos com o nome do cliente. O código começa bem: 1 query busca os pedidos.');
        const r0 = pacote('req', 'SELECT pedidos', 250, 75, 130);
        await voa(r0, 470, 1.2);
        r0.remove();
        pulso(bd);
        contar(qtd, 0, 1, '', undefined);
        qtd.style.fill = '';
        contar(tempo, 0, 10, '', ms);
        const r0b = pacote('resp', '100 pedidos', 470, 135, 112);
        await voa(r0b, 280, 1.1);
        r0b.remove();
        rotPed.textContent = 'clientes não buscados';
        await espera(1.6);

        passo(2, 'Só que cada pedido tem um cliente. Ao mostrar o nome, o código faz uma query nova por pedido: pedido 1, pedido 2, pedido 3…');
        let total = 1;
        for (let i = 1; i <= 5; i++) {
          const g = pacote('req', `cliente #${i}`, 250, 75, 104);
          await voa(g, 470, 0.45);
          g.remove();
          pulso(bd);
          carrega(i - 1);
          total++;
          qtd.textContent = String(total);
          tempo.textContent = ms(total * 10);
          await espera(0.12);
        }
        await espera(0.8);

        passo(3, 'Com 100 pedidos, são 100 queries extras. O contador dispara: 101 consultas e mais de 1 segundo de tela travada.');
        celulas.forEach((_, i) => setTimeout(() => carrega(i), i * 60));
        rotPed.textContent = 'uma query para cada pedido';
        contar(qtd, total, 101, VERMELHO);
        contar(tempo, total * 10, 1010, VERMELHO, ms);
        aviso('⚠ 1 + N consultas');
        await espera(2.6);

        passo(4, 'Com 10 registros no banco local ninguém percebe. Com 10 mil em produção, a tela trava. É o N+1: uma consulta a mais para cada item da lista.');
        await espera(2);
        resultado('✗ 101 queries · 1.010 ms', false);
      },
    });
  });
}
