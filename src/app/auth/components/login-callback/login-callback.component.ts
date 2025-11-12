import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login-callback',
  templateUrl: './login-callback.component.html'
})
export class LoginCallbackComponent implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const token = params['token'];
      const name = params['name'];
      const email = params['email'];
      const picture = params['picture'];
      const given_name = params['given_name'];
      const family_name = params['family_name'];
      if (token) {
        this.authService.handleLoginSuccess(token, name, email, picture, given_name, family_name);
        this.router.navigate(['/dashboard'])
      } else {
        this.router.navigate(['/login']);
      }
    });
  }
}
