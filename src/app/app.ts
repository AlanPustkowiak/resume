import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly pointerX = signal('50%');
  protected readonly pointerY = signal('50%');

  protected readonly particles = [
    { id: 1, x: '8%', y: '18%', size: '5px', duration: '14s', delay: '-2s', opacity: 0.45 },
    { id: 2, x: '19%', y: '72%', size: '4px', duration: '18s', delay: '-6s', opacity: 0.3 },
    { id: 3, x: '34%', y: '38%', size: '6px', duration: '16s', delay: '-9s', opacity: 0.55 },
    { id: 4, x: '52%', y: '14%', size: '3px', duration: '13s', delay: '-3s', opacity: 0.38 },
    { id: 5, x: '61%', y: '62%', size: '5px', duration: '19s', delay: '-8s', opacity: 0.34 },
    { id: 6, x: '72%', y: '28%', size: '4px', duration: '15s', delay: '-10s', opacity: 0.48 },
    { id: 7, x: '86%', y: '54%', size: '6px', duration: '17s', delay: '-5s', opacity: 0.42 },
    { id: 8, x: '92%', y: '80%', size: '4px', duration: '21s', delay: '-12s', opacity: 0.28 },
    { id: 9, x: '44%', y: '85%', size: '5px', duration: '20s', delay: '-4s', opacity: 0.36 },
    { id: 10, x: '27%', y: '8%', size: '3px', duration: '12s', delay: '-7s', opacity: 0.4 },
  ];

  protected readonly fullName = 'Alan Pustkowiak';
  protected readonly role = 'Junior Software Developer';
  protected readonly githubUrl = 'https://github.com/AlanPustkowiak';
  protected readonly email = 'alan.pustkowiak@outlook.com';

  protected onPointerMove(event: PointerEvent): void {
    const target = event.currentTarget as HTMLElement | null;
    if (!target) {
      return;
    }

    const rect = target.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    this.pointerX.set(`${x.toFixed(2)}%`);
    this.pointerY.set(`${y.toFixed(2)}%`);
  }

  protected onPointerLeave(): void {
    this.pointerX.set('50%');
    this.pointerY.set('50%');
  }
}
