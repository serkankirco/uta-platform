import { Body, Controller, Post, HttpException, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterCompanyDto } from './dto/register-company.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() registerDto: RegisterCompanyDto) {
    try {
      const company = await this.authService.registerCompany(registerDto);
      return { success: true, data: company };
    } catch (error) {
      throw new HttpException({ success: false, message: error.message }, HttpStatus.BAD_REQUEST);
    }
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    try {
      const company = await this.authService.login(loginDto);
      // Şimdilik sadece user data dönüyoruz. MVP sonrasında buraya JWT Token da eklenebilir.
      return { success: true, data: company };
    } catch (error) {
      throw new HttpException({ success: false, message: error.message }, HttpStatus.UNAUTHORIZED);
    }
  }

  @Post('admin/login')
  async adminLogin(@Body() loginDto: LoginDto) {
    try {
      const admin = await this.authService.adminLogin(loginDto);
      // Generate a mock JWT for now
      const access_token = `mock-jwt-admin-${admin.id}-${Date.now()}`;
      return { success: true, access_token, data: admin };
    } catch (error) {
      throw new HttpException({ success: false, message: error.message }, HttpStatus.UNAUTHORIZED);
    }
  }
}

