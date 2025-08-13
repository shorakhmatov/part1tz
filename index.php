<?php
/**
 * Приложение База знаний
 * Главная точка входа
 */

// Подключаем класс KnowledgeBase
require_once 'KnowledgeBase.php';

// Создаем экземпляр и получаем данные
$kb = new KnowledgeBase();
$data = $kb->getData();
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>База знаний</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <h1>База знаний</h1>
        
        <div class="knowledge-base">
            <!-- Блок Тема -->
            <div class="section themes-section">
                <h2>Тема</h2>
                <div class="items" id="themes">
                    <?php foreach ($data['themes'] as $themeId => $theme): ?>
                        <div class="item theme-item" data-theme-id="<?php echo $themeId; ?>">
                            <?php echo htmlspecialchars($theme['name']); ?>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>

            <!-- Блок Подтема -->
            <div class="section subtopics-section">
                <h2>Подтема</h2>
                <div class="items" id="subtopics">
                    <!-- Подтемы будут загружены через JavaScript -->
                </div>
            </div>

            <!-- Блок Содержимое -->
            <div class="section content-section">
                <h2>Содержимое</h2>
                <div class="content" id="content">
                    <!-- Содержимое будет загружено через JavaScript -->
                </div>
            </div>
        </div>
    </div>

    <script>
        // Передаем данные в JavaScript
        const knowledgeBaseData = <?php echo json_encode($data, JSON_UNESCAPED_UNICODE); ?>;
    </script>
    <script src="script.js"></script>
</body>
</html>
