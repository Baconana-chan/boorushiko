import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Favicon } from './core/favicon';
import { I18n } from './core/i18n';
import { Header } from './layout/header/header';
import { NekoClock } from './shared/neko-clock/neko-clock';
import { TentIcon } from './shared/tent-icon/tent-icon';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Header, NekoClock, TentIcon],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  readonly i18n = inject(I18n);
  readonly year = new Date().getFullYear();
  /** Starting the service keeps the tab icon in step with the content filter. */
  readonly favicon = inject(Favicon);
}
