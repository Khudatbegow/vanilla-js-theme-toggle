const themeToggleButtons = document.querySelectorAll("[data-js-toggle-theme-button]");
const LOCAL_STORAGE_KEY = "theme";
const HTML = document.documentElement;

/// 1. Получаем тему из localStorage
const getSavedTheme = (key) => {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.warn("Не удалось получить тему из localStorage:", error);
    return null;
  }
};

/// 2. Узнаем системную тему у пользователя (светлая или темная)
const getSystemTheme = () => {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

/// 3. Сохраняем выбранную тему в localStorage
const setThemeToLocalStorage = (key, theme) => {
  try {
    localStorage.setItem(key, theme);
  } catch (error) {
    console.warn("Не удалось сохранить тему в localStorage:", error);
  }
};

/// 4. Обновляем состояния radio кнопок
const updateRadioButtons = (theme) => {
  themeToggleButtons.forEach((button) => {
    button.checked = button.value === theme;
  });
};

/// 5. Применяем выбранную темы
const applyTheme = (theme) => {
  /// 5.1 Если выбрана «системная» то сначала узнаем, какая она на самом деле
  let currentTheme = theme;
  if (currentTheme === "system") currentTheme = getSystemTheme();

  HTML.setAttribute("data-theme", currentTheme);
  setThemeToLocalStorage(LOCAL_STORAGE_KEY, theme);
  updateRadioButtons(theme);
};

/// 6. Обработчик переключения темы
const handleThemeChange = ({ target }) => applyTheme(target.value);

/// 7. Обновляем тему, если пользователь сменил ее в настройках ОС
const handleSystemThemeChange = (event) => {
  /// 7.1 Если стоит режим «системная», то применяем его заново
  const savedTheme = getSavedTheme(LOCAL_STORAGE_KEY);
  if (savedTheme === "system") {
    applyTheme("system");
  }
};

/// 8. Инициализация темы
const initTheme = () => {
  const savedTheme = getSavedTheme(LOCAL_STORAGE_KEY);
  applyTheme(savedTheme || "system");
};

/// 9. Настройка обработчиков событий
const setupEventHandlers = () => {
  themeToggleButtons.forEach((input) => {
    input.addEventListener("change", handleThemeChange);
  });
  /// 9.1 Следим, меняет ли пользователь тему в системе
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", handleSystemThemeChange);
};

/// 10. Запускаем весь код после загрузки страницы
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  setupEventHandlers();
});
