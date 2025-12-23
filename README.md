# 🛠️ DevKit Console

<p align="center">
  <img src="https://img.shields.io/badge/Platform-Windows-blue?style=for-the-badge&logo=windows" alt="Platform">
  <img src="https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js" alt="Node.js">
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" alt="License">
</p>

<p align="center">
  <b>Swiss Army Knife CLI for Developers</b><br>
  20+ полезных инструментов в одном консольном приложении
</p>

```
  ███╗   ██╗██╗ ██████╗███████╗  ██████╗ █████╗ ███╗   ███╗███████╗
  ████╗  ██║██║██╔════╝██╔════╝ ██╔════╝██╔══██╗████╗ ████║██╔════╝
  ██╔██╗ ██║██║██║     █████╗   ██║     ███████║██╔████╔██║█████╗  
  ██║╚██╗██║██║██║     ██╔══╝   ██║     ██╔══██║██║╚██╔╝██║██╔══╝  
  ██║ ╚████║██║╚██████╗███████╗ ╚██████╗██║  ██║██║ ╚═╝ ██║███████╗
  ╚═╝  ╚═══╝╚═╝ ╚═════╝╚══════╝  ╚═════╝╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝
```

## ⚡ Быстрый старт

Скачай `devkit.exe` из [Releases](../../releases) и запусти!

## 🎯 Возможности

### 📦 Страница 1 — Базовые инструменты
| # | Инструмент | Описание |
|---|------------|----------|
| 1 | UUID Generator | Генерация UUID v4 |
| 2 | Password Generator | Безопасные пароли с настройками |
| 3 | Base64 Enc/Dec | Кодирование и декодирование Base64 |
| 4 | Hash String | MD5, SHA1, SHA256, SHA512 |
| 5 | JSON Formatter | Форматирование и валидация JSON |
| 6 | Timestamp Tools | Конвертация Unix timestamp ↔ Date |
| 7 | IP Addresses | Локальный и внешний IP |
| 8 | Port Checker | Проверка доступности порта |
| 9 | Gitignore Gen | Генератор .gitignore (Node, Python, Go, Java) |
| 10 | Dockerfile Gen | Создание Dockerfile из package.json |

### 🚀 Страница 2 — Продвинутые инструменты
| # | Инструмент | Описание |
|---|------------|----------|
| 1 | JWT Decoder | Расшифровка JWT токенов |
| 2 | Regex Tester | Тестирование регулярных выражений |
| 3 | HTTP Client | GET/POST/PUT/DELETE запросы |
| 4 | Env Generator | Создание .env с секретами |
| 5 | Lorem Ipsum | Генератор текста-заглушки |
| 6 | Color Converter | HEX ↔ RGB ↔ HSL |
| 7 | URL Encode/Decode | Кодирование URL |
| 8 | QR Code (ASCII) | Визуальный QR код |
| 9 | Escape/Unescape | HTML, JSON, SQL экранирование |
| 10 | Diff Checker | Сравнение двух текстов |

## 🌍 Языки

- 🇷🇺 Русский
- 🇬🇧 English

Переключение: нажми `L` в меню

## 🔧 Сборка из исходников

```bash
# Клонировать репозиторий
git clone https://github.com/nicecame4060-eng/DevKit-Console.git
cd DevKit-Console

# Установить зависимости
npm install

# Собрать exe
npm run build
```

## 📁 Структура проекта

```
devkit/
├── build/
│   └── index.cjs      # Исходный код (CommonJS)
├── dist/
│   └── devkit.exe     # Готовое приложение
├── src/               # ES Modules версия
├── package.json
└── README.md
```

## 🤝 Contributing

Pull requests приветствуются! Для крупных изменений сначала откройте issue.

## 📝 License

[MIT](LICENSE)

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/nicecame4060-eng">NiceCame</a>
</p>
