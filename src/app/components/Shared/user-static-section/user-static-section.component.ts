import { Component, Input, OnInit } from '@angular/core';
import { RustyFrameComponent } from '../FantasyUI/Frames/rusty-frame/rusty-frame.component';

@Component({
  selector: 'app-user-static-section',
  templateUrl: './user-static-section.component.html',
  styleUrls: ['./user-static-section.component.scss'],
  imports: [RustyFrameComponent]
})
export class UserStaticSectionComponent implements OnInit {
  @Input() countPoint: number = 0;
  @Input() maxPoint: number = 0
  @Input() icon: string = '';
  @Input() title:string = 'очки умений';
  constructor() { }

  ngOnInit() {}
}

