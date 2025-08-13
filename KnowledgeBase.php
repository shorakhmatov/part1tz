<?php
/**
 * Класс База знаний
 * Обрабатывает структуру данных и операции для базы знаний
 */
class KnowledgeBase
{
    private $data;

    public function __construct()
    {
        $this->initializeData();
    }

    /**
     * Инициализация структуры данных базы знаний
     */
    private function initializeData()
    {
        $this->data = [
            'themes' => [
                'theme1' => [
                    'name' => 'Тема 1',
                    'subtopics' => [
                        'subtopic1_1' => [
                            'name' => 'Подтема 1.1',
                            'content' => 'Некий текст, привязанный к Подтеме 1.1'
                        ],
                        'subtopic1_2' => [
                            'name' => 'Подтема 1.2',
                            'content' => 'Некий текст, привязанный к Подтеме 1.2'
                        ],
                        'subtopic1_3' => [
                            'name' => 'Подтема 1.3',
                            'content' => 'Некий текст, привязанный к Подтеме 1.3'
                        ]
                    ]
                ],
                'theme2' => [
                    'name' => 'Тема 2',
                    'subtopics' => [
                        'subtopic2_1' => [
                            'name' => 'Подтема 2.1',
                            'content' => 'Некий текст, привязанный к Подтеме 2.1'
                        ],
                        'subtopic2_2' => [
                            'name' => 'Подтема 2.2',
                            'content' => 'Некий текст, привязанный к Подтеме 2.2'
                        ],
                        'subtopic2_3' => [
                            'name' => 'Подтема 2.3',
                            'content' => 'Некий текст, привязанный к Подтеме 2.3'
                        ]
                    ]
                ]
            ]
        ];
    }

    /**
     * Получить все данные базы знаний
     * @return array
     */
    public function getData()
    {
        return $this->data;
    }

    /**
     * Получить подтемы для конкретной темы
     * @param string $themeId
     * @return array|null
     */
    public function getSubtopics($themeId)
    {
        return isset($this->data['themes'][$themeId]) ? 
               $this->data['themes'][$themeId]['subtopics'] : null;
    }

    /**
     * Получить содержимое для конкретной подтемы
     * @param string $themeId
     * @param string $subtopicId
     * @return string|null
     */
    public function getContent($themeId, $subtopicId)
    {
        if (isset($this->data['themes'][$themeId]['subtopics'][$subtopicId])) {
            return $this->data['themes'][$themeId]['subtopics'][$subtopicId]['content'];
        }
        return null;
    }

    /**
     * Получить ID первой подтемы для темы
     * @param string $themeId
     * @return string|null
     */
    public function getFirstSubtopicId($themeId)
    {
        if (isset($this->data['themes'][$themeId]['subtopics'])) {
            $subtopics = array_keys($this->data['themes'][$themeId]['subtopics']);
            return !empty($subtopics) ? $subtopics[0] : null;
        }
        return null;
    }
}
