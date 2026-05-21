<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Contactos;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;
use Carbon\Carbon;

class RegisteredUserController extends Controller
{
    /**
     * Show the registration page.
     */
    public function create(): Response
    {
        return Inertia::render('auth/register');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(Request $request): RedirectResponse
    {

        //dd($request);
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:' . User::class,
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'rfc' => [
                'required',
                'string',
            ],
        ]);

        $empleado = Contactos::empleadoPorRFC($request->rfc);
        if ($empleado->isEmpty()) {
            return back()->withErrors([
                'rfc' => 'El RFC no existe en nuestros registros.'
            ])->withInput();
        }

        $fechaIngreso = Carbon::parse($empleado->first()->fecha_inicio_rel_laboral);
        if ($fechaIngreso->addWeeks(2) > now()) {

            return back()->withErrors([
                'rfc' => 'Debes tener al menos 2 semanas laborando para registrarte.'
            ])->withInput();
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'tin' => $request->rfc
        ]);

        event(new Registered($user));

        Auth::login($user);

        return to_route('dashboard');
    }
}
