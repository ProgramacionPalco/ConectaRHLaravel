<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Support\Facades\Http;

class ResetPasswordNotification extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public $token;

    public function __construct($token)
    {
        $this->token = $token;
    }

    protected function resetUrl($notifiable)
    {
        return url(route(
            'password.reset',
            [
                'token' => $this->token,
                'email' => $notifiable->email,
            ],
            false
        ));
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable)
    {


        $mail = (new MailMessage)
            ->greeting('Hola!')
            ->subject('Notificacion para recuperacion de contraseña')
            ->line('Estas recibiendo este correo debido a que se recibio una peticion de recuperacion de contraseña para tu cuenta.')
            ->error()
            ->action(
                'Recuperar contraseña',
                $this->resetUrl($notifiable)
            )
            ->line(
                'Este link de restablecimiento de contraseña expira en '
                    . config('auth.passwords.' . config('auth.defaults.passwords') . '.expire')
                    . ' minutos.'
            )
            ->line('Si no solicitó un restablecimiento de contraseña, no es necesario realizar ninguna otra acción.')
            ->salutation('Saludos, Grupo Palco');

        //dd($mail->render());
        // mdluna285@gmail.com
        Http::post('http://201.174.154.242:8012/envioCorreosConecta/correoRecuperacionCuenta.php', [
            'correo' => $notifiable->email,
            'asunto' => 'Notificacion para recuperacion de contraseña',
            'mensaje' => (string)$mail->render()
        ]);

        return $mail;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }




    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            //
        ];
    }
}
