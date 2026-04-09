import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateAdminUserDto {
  @IsString()
  @IsNotEmpty({ message: 'İsim alanı boş bırakılamaz.' })
  name: string;

  @IsEmail({}, { message: 'Geçerli bir e-posta adresi giriniz.' })
  @IsNotEmpty({ message: 'E-posta alanı boş bırakılamaz.' })
  email: string;

  @IsString()
  @IsOptional()
  role?: string;
}
