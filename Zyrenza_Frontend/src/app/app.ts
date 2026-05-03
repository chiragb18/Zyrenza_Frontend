import { Component, signal, OnInit, HostListener } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('Zyrenza Sustainable Technologies');
  protected readonly isLoading = signal(true);
  protected readonly scrollProgress = signal(0);

  ngOnInit() {
    // Simulate initial load
    setTimeout(() => {
      this.isLoading.set(false);
    }, 2000);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const currentScroll = window.scrollY;
    this.scrollProgress.set((currentScroll / totalHeight) * 100);
    
    // Set CSS variable for parallax
    document.documentElement.style.setProperty('--scroll-y', `${currentScroll}px`);
  }
}
