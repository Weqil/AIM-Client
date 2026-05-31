import { Component, Input, OnInit } from '@angular/core';


@Component({
  selector: 'app-rusty-frame',
  templateUrl: './rusty-frame.component.html',
  styleUrls: ['./rusty-frame.component.scss'],
  imports:[]
})
export class RustyFrameComponent  implements OnInit {

  constructor() { }

  @Input() withTitle:boolean = false
  @Input() title?:string = 'возглас'
  url = 'assets/images/frames/rusty-frame-border.svg'
  titleUrl = 'assets/images/frames/rusty-frame-border-tittle.svg'

  ngOnInit() {}

}
