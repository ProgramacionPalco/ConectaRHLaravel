@props(['url'])
<tr>
    <td class="header">
        <a href="{{ $url }}" style="display: inline-block; color:#c1121f !important; text-decoration:none;">
            @if (trim($slot) === 'Laravel')
                {{-- <img src="https://laravel.com/img/notification-logo-v2.1.png" class="logo" alt="Laravel Logo"> --}}
                <div
                    style="
        font-size: 32px;
        font-weight: bold;
        color: #c1121f !important;
        letter-spacing: 1px;
        padding: 20px 0;
        text-align: center;
    ">
                    Conecta Palco
                </div>
            @else
                {!! $slot !!}
            @endif
        </a>
    </td>
</tr>
