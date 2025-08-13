/**
 * JavaScript для Базы знаний
 * Обрабатывает взаимодействие с интерфейсом и обновление содержимого
 */
class KnowledgeBaseUI {
    constructor(data) {
        this.data = data;
        this.currentTheme = null;
        this.currentSubtopic = null;
        this.init();
    }

    /**
     * Инициализация приложения
     */
    init() {
        this.bindEvents();
        this.setDefaultSelection();
    }

    /**
     * Привязка обработчиков событий
     */
    bindEvents() {
        // Theme selection
        document.querySelectorAll('.theme-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const themeId = e.target.getAttribute('data-theme-id');
                this.selectTheme(themeId);
            });
        });
    }

    /**
     * Установка выбора по умолчанию (Тема 1, первая подтема)
     */
    setDefaultSelection() {
        // По требованию: при загрузке должна быть выбрана Тема 1, Подтема 1.1
        this.selectTheme('theme1');
    }

    /**
     * Выбрать тему и обновить интерфейс
     * @param {string} themeId 
     */
    selectTheme(themeId) {
        if (!this.data.themes[themeId]) return;

        this.currentTheme = themeId;
        
        // Обновить визуальное выделение темы
        this.updateThemeSelection(themeId);
        
        // Загрузить подтемы для этой темы
        this.loadSubtopics(themeId);
        
        // Автоматически выбрать первую подтему
        const firstSubtopicId = this.getFirstSubtopicId(themeId);
        if (firstSubtopicId) {
            this.selectSubtopic(firstSubtopicId);
        }
    }

    /**
     * Выбрать подтему и обновить содержимое
     * @param {string} subtopicId 
     */
    selectSubtopic(subtopicId) {
        if (!this.currentTheme || !this.data.themes[this.currentTheme].subtopics[subtopicId]) return;

        this.currentSubtopic = subtopicId;
        
        // Обновить визуальное выделение подтемы
        this.updateSubtopicSelection(subtopicId);
        
        // Загрузить содержимое для этой подтемы
        this.loadContent(this.currentTheme, subtopicId);
    }

    /**
     * Обновить визуальное выделение темы
     * @param {string} themeId 
     */
    updateThemeSelection(themeId) {
        // Remove previous selection
        document.querySelectorAll('.theme-item').forEach(item => {
            item.classList.remove('selected');
        });
        
        // Добавить выделение к текущей теме
        const themeElement = document.querySelector(`[data-theme-id="${themeId}"]`);
        if (themeElement) {
            themeElement.classList.add('selected');
        }
    }

    /**
     * Обновить визуальное выделение подтемы
     * @param {string} subtopicId 
     */
    updateSubtopicSelection(subtopicId) {
        // Remove previous selection
        document.querySelectorAll('.subtopic-item').forEach(item => {
            item.classList.remove('selected');
        });
        
        // Добавить выделение к текущей подтеме
        const subtopicElement = document.querySelector(`[data-subtopic-id="${subtopicId}"]`);
        if (subtopicElement) {
            subtopicElement.classList.add('selected');
        }
    }

    /**
     * Загрузить подтемы для темы
     * @param {string} themeId 
     */
    loadSubtopics(themeId) {
        const subtopicsContainer = document.getElementById('subtopics');
        const subtopics = this.data.themes[themeId].subtopics;
        
        let html = '';
        for (const [subtopicId, subtopic] of Object.entries(subtopics)) {
            html += `<div class="item subtopic-item" data-subtopic-id="${subtopicId}">
                        ${this.escapeHtml(subtopic.name)}
                     </div>`;
        }
        
        subtopicsContainer.innerHTML = html;
        
        // Привязать события к новым элементам подтем
        document.querySelectorAll('.subtopic-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const subtopicId = e.target.getAttribute('data-subtopic-id');
                this.selectSubtopic(subtopicId);
            });
        });
    }

    /**
     * Загрузить содержимое для подтемы
     * @param {string} themeId 
     * @param {string} subtopicId 
     */
    loadContent(themeId, subtopicId) {
        const contentContainer = document.getElementById('content');
        const content = this.data.themes[themeId].subtopics[subtopicId].content;
        
        // Добавить эффект затухания
        contentContainer.classList.remove('fade-in');
        
        setTimeout(() => {
            contentContainer.innerHTML = this.escapeHtml(content);
            contentContainer.classList.add('fade-in');
        }, 100);
    }

    /**
     * Получить ID первой подтемы для темы
     * @param {string} themeId 
     * @returns {string|null}
     */
    getFirstSubtopicId(themeId) {
        const subtopics = this.data.themes[themeId].subtopics;
        const keys = Object.keys(subtopics);
        return keys.length > 0 ? keys[0] : null;
    }

    /**
     * Экранирование HTML для предотвращения XSS
     * @param {string} text 
     * @returns {string}
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Инициализация приложения после загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    if (typeof knowledgeBaseData !== 'undefined') {
        new KnowledgeBaseUI(knowledgeBaseData);
    } else {
        console.error('Данные базы знаний не найдены');
    }
});
