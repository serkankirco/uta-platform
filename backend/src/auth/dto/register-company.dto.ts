import { IsEmail, IsNotEmpty, IsString, Length, Matches } from 'class-validator';

export class RegisterCompanyDto {
  @IsNotEmpty()
  @IsString()
  @Length(2, 100)
  companyName: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^\d{10}$/,{message:'Vergi numarası 10 haneli olmalıdır.'})
  taxNumber: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  @Length(8, 100)
  password: string;

  @IsString()
  sector?: string;
}
