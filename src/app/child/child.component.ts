import { Component, Input, OnChanges, OnInit, SimpleChanges, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent implements OnInit, OnChanges, OnDestroy {
  @Input() text: string = '';

  ngOnInit() {
    console.log('Child ngOnInit called');
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(this.text);
  }
  constructor() {
    console.log('Child Constructor called');
  }
  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
    console.log('Child ngOnDestroy called');
  }

}
