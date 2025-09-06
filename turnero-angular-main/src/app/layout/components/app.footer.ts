import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LayoutService } from '@/layout/service/layout.service';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: '[app-footer]',
    standalone: true,
    imports: [CommonModule, RouterModule, ButtonModule],
    template: ` <div class="layout-footer">
        <img src="/layout/images/logo/icon.svg" alt="footer-logo" />
    </div>`
})
export class AppFooter {
    layoutService: LayoutService = inject(LayoutService);
}
