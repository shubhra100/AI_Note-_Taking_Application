import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, StickyNote, ShieldCheck, Zap, Info, ArrowRight } from 'lucide-angular';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  readonly StickyNote = StickyNote;
  readonly ShieldCheck = ShieldCheck;
  readonly Zap = Zap;
  readonly Info = Info;
  readonly ArrowRight = ArrowRight;

  year = new Date().getFullYear();
}
