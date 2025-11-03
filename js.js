    $(function() {
      const words = [
        { en: "apple", uk: "яблуко" },
        { en: "house", uk: "дім" },
        { en: "book", uk: "книга" },
        { en: "dog", uk: "собака" },
        { en: "water", uk: "вода" },
        { en: "sun", uk: "сонце" },
        { en: "car", uk: "автомобіль" },
        { en: "tree", uk: "дерево" },
        { en: "music", uk: "музика" },
        { en: "school", uk: "школа" }
      ];

      let shuffled = [];
      let index = 0;
      let correct = 0;
      let wrong = 0;

      function shuffle(array) {
        return array.sort(() => Math.random() - 0.5);
      }

      function nextWord() {
        if (index < shuffled.length) {
          $("#word").text(shuffled[index].en);
          $("#answer").val("").focus();
          $("#progress").text(`Слово ${index + 1} із ${shuffled.length}. ✅ ${correct} ❌ ${wrong}`);
        } else {
          showResult();
        }
      }

      function showResult() {
        $("#card-container").hide();
        let level = "";
        const percent = (correct / shuffled.length) * 100;

        if (percent >= 90) level = "Відмінно! 🌟";
        else if (percent >= 70) level = "Добре 💪";
        else if (percent >= 50) level = "Середній рівень 🙂";
        else level = "Потрібно ще практикувати 🕓";

        $("#result-text").html(`Вірних відповідей: ${correct}<br>Невірних: ${wrong}<br><b>${level}</b>`);
        $("#modal").fadeIn();
      }

      $("#check").click(function() {
        const userAnswer = $("#answer").val().trim().toLowerCase();
        const correctAnswer = shuffled[index].uk.toLowerCase();

        if (userAnswer === correctAnswer) {
          correct++;
        } else {
          wrong++;
        }

        index++;
        nextWord();
      });

      $("#restart").click(function() {
        $("#modal").hide();
        startGame();
      });

      function startGame() {
        shuffled = shuffle([...words]);
        index = 0;
        correct = 0;
        wrong = 0;
        $("#card-container").show();
        nextWord();
      }

      startGame();
    });