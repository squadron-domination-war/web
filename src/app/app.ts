import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MenuWidget } from '../widgets/menu';

@Component({
  imports: [RouterModule, MenuWidget],
  selector: 'sdw-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'Squadrons Domination War';
}
