/* BunMixer 사이트 설정. kit.js보다 먼저 불러옴 */
window.SITE = {
  id: 'bunmixer',
  name: 'BunMixer',
  defaultLang: 'en',
  langs: [['en', 'English'], ['ko', '한국어'], ['ja', '日本語'], ['zh-Hans', '简体中文'], ['zh-Hant', '繁體中文'], ['es', 'Español'], ['de', 'Deutsch'], ['fr', 'Français']],
  logo: { light: 'assets/img/icon.webp' },
  nav: [
  {
    "k": "support",
    "href": "support.html",
    "label": {
      "en": "Support",
      "ko": "지원",
      "ja": "サポート",
      "zh-Hans": "支持",
      "zh-Hant": "支援",
      "es": "Soporte",
      "de": "Support",
      "fr": "Assistance"
    }
  },
  {
    "k": "privacy",
    "href": "privacy.html",
    "label": {
      "en": "Privacy",
      "ko": "개인정보 처리방침",
      "ja": "プライバシー",
      "zh-Hans": "隐私",
      "zh-Hant": "隱私權",
      "es": "Privacidad",
      "de": "Datenschutz",
      "fr": "Confidentialité"
    }
  }
],
  cta: {
  "href": "https://apps.apple.com/us/app/bunmixer/id6785348274",
  "label": {
    "en": "App Store",
    "ko": "App Store",
    "ja": "App Store",
    "zh-Hans": "App Store",
    "zh-Hant": "App Store",
    "es": "App Store",
    "de": "App Store",
    "fr": "App Store"
  }
},
  titles: {
  "home": {
    "en": "BunMixer",
    "ko": "BunMixer",
    "ja": "BunMixer",
    "zh-Hans": "BunMixer",
    "zh-Hant": "BunMixer",
    "es": "BunMixer",
    "de": "BunMixer",
    "fr": "BunMixer"
  },
  "support": {
    "en": "BunMixer Support",
    "ko": "BunMixer 지원",
    "ja": "BunMixer サポート",
    "zh-Hans": "BunMixer 支持",
    "zh-Hant": "BunMixer 支援",
    "es": "Soporte de BunMixer",
    "de": "BunMixer Support",
    "fr": "Assistance BunMixer"
  },
  "privacy": {
    "en": "BunMixer · Privacy Policy",
    "ko": "BunMixer · 개인정보 처리방침",
    "ja": "BunMixer · プライバシーポリシー",
    "zh-Hans": "BunMixer · 隐私政策",
    "zh-Hant": "BunMixer · 隱私權政策",
    "es": "BunMixer · Política de privacidad",
    "de": "BunMixer · Datenschutzerklärung",
    "fr": "BunMixer · Politique de confidentialité"
  }
},
  descriptions: {
  "home": {
    "ko": "시스템 음량은 그대로 두고 지원되는 앱의 재생 음량을 앱별로 조절합니다.",
    "en": "Keep system volume unchanged while controlling playback volume separately for supported apps.",
    "de": "Behält die Systemlautstärke bei und regelt die Wiedergabelautstärke unterstützter Apps separat.",
    "es": "Mantén el volumen del sistema y controla por separado el volumen de reproducción de las apps compatibles.",
    "fr": "Conserve le volume système tout en réglant séparément le volume de lecture des apps compatibles.",
    "ja": "システム音量を変えずに、対応アプリの再生音量をアプリごとに調整します。",
    "zh-Hans": "保持系统音量不变，分别调节受支持 App 的播放音量。",
    "zh-Hant": "保持系統音量不變，分別調整支援 App 的播放音量。"
  },
  "support": {
    "en": "Answers about permissions, audio processing and per-app volume.",
    "ko": "권한, 오디오 처리, 앱별 음량에 관한 답변입니다.",
    "ja": "権限、オーディオ処理、アプリ別音量についてのご案内です。",
    "zh-Hans": "关于权限、音频处理和按 App 音量的解答。",
    "zh-Hant": "關於權限、音訊處理與各 App 音量的解答。",
    "es": "Respuestas sobre permisos, procesamiento de audio y volumen por app.",
    "de": "Antworten zu Berechtigungen, Audioverarbeitung und App-Lautstärke.",
    "fr": "Réponses sur les autorisations, le traitement audio et le volume par app."
  },
  "privacy": {
    "en": "Selected app audio is processed locally and temporarily on your Mac, only while controls are active. It is never saved or transmitted.",
    "ko": "선택한 앱의 오디오는 조절이 켜져 있는 동안에만 Mac에서 일시적으로 처리되며, 저장되거나 전송되지 않습니다.",
    "ja": "選んだアプリのオーディオは、調整中だけ Mac 上で一時的に処理され、保存や送信はされません。",
    "zh-Hans": "所选 App 的音频仅在控制开启期间于你的 Mac 上临时处理，不会被保存或传输。",
    "zh-Hant": "所選 App 的音訊僅在控制開啟期間於你的 Mac 上暫時處理，不會被儲存或傳輸。",
    "es": "El audio de la app seleccionada se procesa en tu Mac de forma local y temporal, solo mientras los controles están activos. Nunca se guarda ni se transmite.",
    "de": "Audio der ausgewählten App wird lokal und nur vorübergehend auf deinem Mac verarbeitet, solange die Steuerung aktiv ist. Es wird nie gespeichert oder übertragen.",
    "fr": "L’audio de l’app choisie est traité localement et temporairement sur votre Mac, uniquement pendant que les réglages sont actifs. Il n’est jamais enregistré ni transmis."
  }
},
  foot: {
  "links": [
    {
      "href": "index.html",
      "label": {
        "en": "Home",
        "ko": "홈",
        "ja": "ホーム",
        "zh-Hans": "首页",
        "zh-Hant": "首頁",
        "es": "Inicio",
        "de": "Startseite",
        "fr": "Accueil"
      }
    },
    {
      "href": "support.html",
      "label": {
        "en": "Support",
        "ko": "지원",
        "ja": "サポート",
        "zh-Hans": "支持",
        "zh-Hant": "支援",
        "es": "Soporte",
        "de": "Support",
        "fr": "Assistance"
      }
    },
    {
      "href": "privacy.html",
      "label": {
        "en": "Privacy Policy",
        "ko": "개인정보 처리방침",
        "ja": "プライバシーポリシー",
        "zh-Hans": "隐私政策",
        "zh-Hant": "隱私權政策",
        "es": "Política de privacidad",
        "de": "Datenschutzerklärung",
        "fr": "Politique de confidentialité"
      }
    },
    {
      get href() {
        return document.body.dataset.page === 'support'
          ? '#board'
          : 'support.html?lang=' + encodeURIComponent(window.LG.lang) + '#board';
      },
      "label": {
        "en": "Contact",
        "ko": "문의",
        "ja": "お問い合わせ",
        "zh-Hans": "联系",
        "zh-Hant": "聯絡",
        "es": "Contacto",
        "de": "Kontakt",
        "fr": "Contact"
      }
    },
    {
      "href": "https://github.com/Facta-Leopard/BunMixer",
      "label": {
        "en": "GitHub",
        "ko": "GitHub",
        "ja": "GitHub",
        "zh-Hans": "GitHub",
        "zh-Hant": "GitHub",
        "es": "GitHub",
        "de": "GitHub",
        "fr": "GitHub"
      }
    }
  ],
  "notes": [
    {
      "en": "Apple, the Apple logo, Mac, macOS and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.",
      "ko": "Apple, Apple 로고, Mac, macOS, App Store는 미국 및 기타 국가에 등록된 Apple Inc.의 상표입니다.",
      "ja": "Apple、Appleロゴ、Mac、macOS、App Storeは、米国その他の国で登録されたApple Inc.の商標です。",
      "zh-Hans": "Apple、Apple 标志、Mac、macOS 和 App Store 是 Apple Inc. 在美国和其他国家/地区注册的商标。",
      "zh-Hant": "Apple、Apple 標誌、Mac、macOS 與 App Store 是 Apple Inc. 在美國及其他國家/地區註冊的商標。",
      "es": "Apple, el logotipo de Apple, Mac, macOS y App Store son marcas comerciales de Apple Inc., registradas en EE. UU. y en otros países.",
      "de": "Apple, das Apple Logo, Mac, macOS und App Store sind Marken der Apple Inc., die in den USA und weiteren Ländern eingetragen sind.",
      "fr": "Apple, le logo Apple, Mac, macOS et App Store sont des marques d’Apple Inc., déposées aux États-Unis et dans d’autres pays."
    }
  ],
  "copy": "© 2026 BunMixer. All rights reserved."
}
};
