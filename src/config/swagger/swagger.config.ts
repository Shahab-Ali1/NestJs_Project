import { DocumentBuilder } from "@nestjs/swagger";

export const swaggerConfig = new DocumentBuilder()
    .setTitle(`${process.env.APP_NAME} API`)
    .setDescription(`${process.env.APP_NAME} API description`)
    .setVersion('1.0')
    .setContact(
        'Shahab Ali',
        'https://doozielabs.com',
        'shahabali@gmail.com',
      )
    .build();