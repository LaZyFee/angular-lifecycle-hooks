import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'angular-lifecycle-hooks';

  @Input() text: string = '';
  isChild: boolean = true;

  toggle() {
    this.isChild = !this.isChild;
  }

  ngOnInit() {
    console.log('Parent ngOnInit called');
  }
  constructor() {
    console.log('Parent Constructor called');
  }


}
