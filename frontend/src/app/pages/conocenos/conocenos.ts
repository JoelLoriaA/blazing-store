import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { I18nService } from '../../core/i18n/i18n.service';

@Component({
  selector: 'app-conocenos',
  standalone: true,
  templateUrl: './conocenos.html',
  styleUrl: './conocenos.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Conocenos {
  protected readonly i18n = inject(I18nService);
}
