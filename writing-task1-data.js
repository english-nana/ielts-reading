// ==========================================================================
// STAGE 2: IELTS WRITING TASK 1 CURRICULUM (11 LESSONS · TARGET BAND 6.5)
// Track 1 (01–04): Task 1 Foundation Skills (Intro, Overview, Trends, Comparisons)
// Track 2 (05–11): Full Practice on All 7 Academic Task 1 Chart Types
// ==========================================================================

window.WRITING_TASK1_UNITS = [
  // ========================================================================
  // TRACK 1 · LESSON 01: TASK 1 BASICS & WRITING THE INTRODUCTION
  // ========================================================================
  {
    id: "wr-t1-1",
    stage: 2,
    track: "foundation",
    trackLabel: "Chặng 1 · Nền tảng",
    number: "01",
    unitIndex: 1,
    titleEn: "Task 1 Basics & Introduction",
    titleVi: "Tổng quan Task 1 & Paraphrase Mở bài",
    description: "Hiểu cấu trúc 4 đoạn chuẩn Band 6.5 và công thức viết lại đề (Introduction) trong 3 phút",
    writingTaskTitle: "Write 2 Task 1 Introductions",
    writingTaskVi: "Thực hành viết 2 câu Mở bài chuẩn Task 1",
    visualKey: "t1-line-meat",
    sectionLabels: {
      vocabulary: { label: "Công thức & Từ vựng", labelVi: "4 đoạn chuẩn & Từ đồng nghĩa" },
      phrases: { label: "Luyện Paraphrase", labelVi: "Sắp xếp & Viết lại đề bài" },
      writing: { label: "Viết Mở bài", labelVi: "Thực hành viết 2 câu Intro" }
    },
    sections: {
      vocabulary: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "The 4-Paragraph Blueprint for Band 6.5",
            titleVi: "Khung 4 đoạn chuẩn mực để đạt Band 6.5",
            nextLabel: "Tiếp: 2. Luyện Paraphrase",
            intro: "IELTS Writing Task 1 yêu cầu bạn mô tả khách quan một biểu đồ/bảng/quy trình/bản đồ trong khoảng 20 phút, tối thiểu 150 từ. Bạn TUYỆT ĐỐI KHÔNG nêu ý kiến cá nhân (không dùng I think / in my opinion).",
            bullets: [
              "<strong>Đoạn 1 — Introduction (1 câu):</strong> Viết lại (paraphrase) đề bài bằng từ đồng nghĩa và cấu trúc khác.",
              "<strong>Đoạn 2 — Overview (2 câu):</strong> Tóm tắt 2–3 xu hướng hoặc đặc điểm nổi bật nhất, <strong>KHÔNG ghi số liệu cụ thể</strong>.",
              "<strong>Đoạn 3 — Body 1 (3–4 câu):</strong> Mô tả chi tiết nhóm số liệu thứ nhất kèm con số chính xác.",
              "<strong>Đoạn 4 — Body 2 (3–4 câu):</strong> Mô tả nhóm số liệu còn lại và so sánh đối chiếu.",
              "<strong>4 tiêu chí chấm Band 6.5:</strong> Đủ Overview & số liệu chính xác (TA), chia đoạn & nối ý mượt (CC), tránh lặp từ đề bài (LR), ít lỗi thì/giới từ và có câu ghép/câu phức (GRA)."
            ],
            table: {
              headers: ["Từ trong đề bài", "Paraphrase chuẩn Band 6.5", "Lưu ý cách dùng"],
              rows: [
                ["shows / gives information about", "illustrates / compares / presents data on", "Chia hiện tại đơn (illustrates / illustrate)"],
                ["the number of + N số nhiều", "how many + N số nhiều + V", "VD: how many tourists visited..."],
                ["the amount of + N không đếm được", "how much + N không đếm được + V", "VD: how much beef was consumed..."],
                ["the percentage of", "the proportion of / the share of", "Dùng nhiều cho Pie Chart & Table"],
                ["from 1979 to 2004", "between 1979 and 2004 / over a 25-year period", "Rất dễ nhớ và an toàn 100%"],
                ["in three countries", "in France, Germany and Spain (liệt kê tên)", "Liệt kê tên cụ thể luôn được điểm từ vựng"]
              ]
            },
            words: [
              { word: "illustrate", ipa: "/ˈɪləstreɪt/", meaning: "minh hoạ, thể hiện", exampleEn: "The line graph illustrates weekly meat consumption from 1979 to 2004.", exampleVi: "Biểu đồ đường minh hoạ lượng tiêu thụ thịt hằng tuần từ 1979 đến 2004." },
              { word: "compare", ipa: "/kəmˈpeə(r)/", meaning: "so sánh", exampleEn: "The bar chart compares telephone call minutes in three categories.", exampleVi: "Biểu đồ cột so sánh số phút gọi điện thoại ở ba hạng mục." },
              { word: "proportion", ipa: "/prəˈpɔːʃn/", meaning: "tỷ lệ, tỷ trọng (= percentage)", exampleEn: "The table shows the proportion of household spending in five nations.", exampleVi: "Bảng số liệu cho thấy tỷ trọng chi tiêu hộ gia đình tại năm quốc gia." },
              { word: "consumption", ipa: "/kənˈsʌmpʃn/", meaning: "sự tiêu thụ", exampleEn: "Average fish consumption stayed low throughout the period.", exampleVi: "Lượng tiêu thụ cá trung bình duy trì ở mức thấp suốt giai đoạn." },
              { word: "expenditure", ipa: "/ɪkˈspendɪtʃə(r)/", meaning: "chi tiêu (= spending)", exampleEn: "The pie charts compare annual school expenditure in three years.", exampleVi: "Các biểu đồ tròn so sánh chi tiêu hằng năm của trường học trong ba năm." },
              { word: "over a 25-year period", ipa: "/ˈəʊvə ə ˈtwenti faɪv jɪə ˈpɪəriəd/", meaning: "trong khoảng thời gian 25 năm", exampleEn: "The chart tracks changes in eating habits over a 25-year period.", exampleVi: "Biểu đồ theo dõi sự thay đổi thói quen ăn uống trong giai đoạn 25 năm." }
            ],
            callout: {
              title: "Mẹo chống bí cho người mới",
              text: "Không cần paraphrase 100% mọi từ trong đề bài! Các danh từ chuyên ngành như 'chicken', 'beef', 'school', 'telephone' hãy giữ nguyên để tránh viết sai nghĩa. Chỉ cần đổi động từ 'shows', đổi 'the percentage/amount of' và đổi cụm thời gian là đã đạt chuẩn Band 6.5–7.0."
            },
            exercises: [
              {
                id: "1.1",
                type: "matching",
                title: "Nối cụm đề bài với cách Paraphrase tương đương",
                instruction: "Chọn chữ cái A–D phù hợp với từng cụm từ thường gặp trong đề Task 1.",
                options: [
                  { key: "A", text: "between 1979 and 2004" },
                  { key: "B", text: "the proportion of" },
                  { key: "C", text: "illustrates / compares" },
                  { key: "D", text: "how much meat was eaten" }
                ],
                items: [
                  { num: 1, prompt: "shows / gives information about", answer: "C" },
                  { num: 2, prompt: "the percentage of", answer: "B" },
                  { num: 3, prompt: "from 1979 to 2004", answer: "A" },
                  { num: 4, prompt: "the amount of meat consumed", answer: "D" }
                ]
              },
              {
                id: "1.2",
                type: "tf",
                title: "Đúng hay Sai về quy tắc IELTS Writing Task 1?",
                instruction: "Xác định các nhận định sau là True hay False.",
                items: [
                  { num: 1, prompt: "You should write at least 150 words and include a clear Overview paragraph.", answer: "True" },
                  { num: 2, prompt: "You should add your personal opinion (e.g., 'I think people should eat more fish') in Task 1.", answer: "False" },
                  { num: 3, prompt: "Copying the exam question word-for-word is a good way to score Band 6.5.", answer: "False" },
                  { num: 4, prompt: "The Introduction usually needs only 1 clear, accurate paraphrased sentence.", answer: "True" }
                ]
              },
              {
                id: "1.3",
                type: "mcq",
                title: "Chọn câu Introduction đạt chuẩn Band 6.5 nhất",
                instruction: "Đề gốc: 'The graph below shows the consumption of fish and different kinds of meat in a European country between 1979 and 2004.'",
                items: [
                  {
                    num: 1,
                    prompt: "Câu Mở bài nào paraphrase tự nhiên và đúng ngữ pháp nhất?",
                    choices: [
                      { key: "A", text: "The line graph below shows the consumption of fish and different kinds of meat between 1979 and 2004." },
                      { key: "B", text: "The line graph illustrates how much fish and three types of meat were eaten per person each week in a European nation from 1979 to 2004." },
                      { key: "C", text: "In my opinion, the line graph shows that chicken is healthier than beef from 1979 to 2004." },
                      { key: "D", text: "The line graph illustrate the number of fish and meat eaten in Europe in 1979 and 2004." }
                    ],
                    answer: "B"
                  },
                  {
                    num: 2,
                    prompt: "Vì sao đáp án D sai ngữ pháp?",
                    choices: [
                      { key: "A", text: "Sai ở 'illustrate' (thiếu s) và dùng 'the number of' cho danh từ không đếm được 'meat/fish'." },
                      { key: "B", text: "Vì không được dùng từ 'Europe'." },
                      { key: "C", text: "Vì câu quá dài." },
                      { key: "D", text: "Vì không có chữ 'below'." }
                    ],
                    answer: "A"
                  }
                ]
              }
            ]
          }
        }
      },
      phrases: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "3 Ready-to-Use Introduction Formulas",
            titleVi: "3 công thức viết Mở bài áp dụng cho mọi đề",
            nextLabel: "Tiếp: 3. Viết Mở bài",
            intro: "Thuộc lòng 3 khuôn câu dưới đây, bạn có thể viết xong phần Introduction của bất kỳ đề Task 1 nào chỉ trong 2–3 phút mà không lo sai ngữ pháp.",
            bullets: [
              "<strong>Công thức 1 (Đổi danh từ):</strong> <em>The [chart] illustrates/compares [the proportion/amount/number of + N] in [place] between [year 1] and [year 2].</em>",
              "<strong>Công thức 2 (Dùng how much / how many):</strong> <em>The [chart] illustrates how much/how many [N + V] over a [X]-year period starting in [year 1].</em>",
              "<strong>Công thức 3 (Quy trình / Bản đồ):</strong> <em>The diagram illustrates the stages involved in [V-ing] / The maps compare the layout of [place] before and after [redevelopment].</em>"
            ],
            callout: {
              title: "Lưu ý nhỏ nhưng cực quan trọng",
              text: "Luôn BỎ chữ 'below' khỏi đề bài khi viết lại (viết 'The line graph illustrates...', KHÔNG viết 'The line graph below illustrates...')."
            },
            exercises: [
              {
                id: "2.1",
                type: "fill",
                title: "Điền từ thích hợp để hoàn thành câu Introduction",
                instruction: "Điền 1 từ chính xác vào mỗi chỗ trống.",
                items: [
                  { num: 1, before: "The line graph", after: "(illustrates / illustrate) weekly meat consumption.", answer: "illustrates" },
                  { num: 2, before: "The table compares the", after: "(proportion / number) of spending on food in five countries.", answer: "proportion", acceptedAnswers: ["percentage", "share"] },
                  { num: 3, before: "The bar chart shows how", after: "(much / many) minutes of phone calls were made.", answer: "many" },
                  { num: 4, before: "Data is presented", after: "(between / from) 1979 and 2004.", answer: "between" }
                ]
              },
              {
                id: "2.2",
                type: "reorder",
                title: "Sắp xếp thành câu Mở bài hoàn chỉnh",
                instruction: "Bấm các thẻ từ theo đúng thứ tự ngữ pháp.",
                items: [
                  {
                    num: 1,
                    tiles: ["compares", "spending", "The", "pie", "charts", "compare", "school"].filter(w => w !== "compares"),
                    answer: "The pie charts compare school spending"
                  },
                  {
                    num: 2,
                    tiles: ["from", "illustrates", "how", "The", "diagram", "sugar", "is", "made", "cane"],
                    answer: "The diagram illustrates how sugar is made from cane"
                  },
                  {
                    num: 3,
                    tiles: ["consumption", "between", "tracks", "and", "The", "graph", "meat", "1979", "2004"],
                    answer: "The graph tracks meat consumption between 1979 and 2004"
                  }
                ]
              }
            ]
          }
        }
      },
      writing: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Practice Writing 2 Task 1 Introductions",
            titleVi: "Thực hành viết 2 câu Mở bài chuẩn Task 1",
            nextLabel: "Bài tiếp: 02. Viết Overview →",
            visualKey: "t1-line-meat",
            intro: "Hãy quan sát biểu đồ đường phía trên và viết 2 câu Introduction độc lập cho 2 đề bài dưới đây (tổng 40–70 từ). Tập trung đổi động từ, cụm danh từ và cụm thời gian chính xác.",
            outlineSteps: [
              { label: "Đề 1 (Biểu đồ đường ở trên)", en: "The graph below shows the consumption of fish and three types of meat in a European country from 1979 to 2004.", vi: "Gợi ý: The line graph illustrates how much fish, chicken, beef and lamb were consumed per person each week in a European nation between 1979 and 2004." },
              { label: "Đề 2 (Biểu đồ cột)", en: "The chart below shows the total number of minutes (in billions) of telephone calls in the UK, divided into three categories, from 1995 to 2002.", vi: "Gợi ý: The bar chart compares total UK phone call time, measured in billions of minutes across three call types, over an eight-year period starting in 1995." }
            ],
            checklist: [
              "Đã bỏ chữ 'below' trong đề bài gốc chưa?",
              "Động từ mở đầu (illustrates / compares) đã chia đúng số ít/số nhiều chưa?",
              "Đã đổi cụm thời gian ('from X to Y' → 'between X and Y' hoặc 'over a ...-year period') chưa?",
              "Không chứa ý kiến cá nhân và không đưa số liệu chi tiết vào Intro?"
            ],
            modelParagraphs: [
              {
                tag: "Intro 1",
                sentences: [
                  {
                    id: "m-t1-1-1",
                    en: "The line graph illustrates the average weekly amount of fish and three kinds of meat consumed per person in a European nation between 1979 and 2004.",
                    vi: "Biểu đồ đường minh hoạ lượng cá và ba loại thịt trung bình hằng tuần được mỗi người tiêu thụ tại một quốc gia châu Âu từ năm 1979 đến năm 2004."
                  }
                ]
              },
              {
                tag: "Intro 2",
                sentences: [
                  {
                    id: "m-t1-1-2",
                    en: "The bar chart compares total telephone call durations in the UK, broken down into three categories, over an eight-year period from 1995 to 2002.",
                    vi: "Biểu đồ cột so sánh tổng thời lượng các cuộc gọi điện thoại tại Vương quốc Anh, chia thành ba hạng mục, trong giai đoạn tám năm từ 1995 đến 2002."
                  }
                ]
              }
            ],
            exercises: [
              {
                id: "3.1",
                type: "writing",
                title: "Viết 2 câu Introduction chuẩn Task 1",
                instruction: "Viết câu Introduction paraphrase lại cả 2 đề bài trong phần dàn ý bên trái (tổng 40–80 từ). Bấm nộp bài để nhận nhận xét sửa lỗi chi tiết.",
                promptBox: "Prompt 1: The graph below shows the consumption of fish and three types of meat in a European country from 1979 to 2004.\n\nPrompt 2: The chart below shows the total number of minutes (in billions) of telephone calls in the UK, divided into three categories, from 1995 to 2002.",
                minWords: 35,
                maxWords: 85,
                items: [{ num: 1, answer: "t1-lesson-1-intro" }]
              }
            ]
          }
        }
      }
    }
  },

  // ========================================================================
  // TRACK 1 · LESSON 02: SPOTTING KEY FEATURES & WRITING THE OVERVIEW
  // ========================================================================
  {
    id: "wr-t1-2",
    stage: 2,
    track: "foundation",
    trackLabel: "Chặng 1 · Nền tảng",
    number: "02",
    unitIndex: 2,
    titleEn: "Writing a Band 6.5 Overview",
    titleVi: "Tìm ý nổi bật & Viết đoạn Tổng quan",
    description: "Đoạn quan trọng nhất quyết định Band 6.0+ hay 5.0: cách tìm 2–3 ý lớn trong 30 giây không ghi số liệu",
    writingTaskTitle: "Write a 2-Sentence Overview",
    writingTaskVi: "Viết đoạn Overview hoàn chỉnh (2 câu)",
    visualKey: "t1-line-meat",
    sectionLabels: {
      vocabulary: { label: "Công thức & Từ vựng", labelVi: "Quy tắc vàng viết Overview" },
      phrases: { label: "Luyện chọn ý & ghép câu", labelVi: "Phân biệt Overview tốt vs yếu" },
      writing: { label: "Viết Overview", labelVi: "Thực hành viết đoạn Overview" }
    },
    sections: {
      vocabulary: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Why Overview Is the Key to Band 6.5",
            titleVi: "Vì sao Overview quyết định điểm Task Achievement?",
            nextLabel: "Tiếp: 2. Luyện chọn ý & ghép câu",
            visualKey: "t1-line-meat",
            intro: "Theo tiêu chí chấm IELTS chính thức, nếu bài viết KHÔNG CÓ đoạn Overview rõ ràng, điểm Task Achievement gần như bị chặn trần ở Band 5.0 dù ngữ pháp bạn có tốt đến đâu. Tin vui: viết Overview thực ra rất dễ nếu dùng đúng quy tắc 2 câu!",
            bullets: [
              "<strong>Vị trí tốt nhất:</strong> Đặt ngay sau câu Introduction (đoạn số 2) để giám khảo nhìn thấy ngay lập tức.",
              "<strong>Từ báo hiệu bắt buộc:</strong> Luôn mở đầu bằng <strong>Overall,</strong> hoặc <strong>In general,</strong>.",
              "<strong>KHÔNG ghi con số cụ thể:</strong> Không viết '250 grams' hay '48%' trong Overview — để dành số liệu cho Body 1 và Body 2.",
              "<strong>Câu 1 (Xu hướng chung):</strong> Cái nào tăng, cái nào giảm, cái nào ít thay đổi nhất?",
              "<strong>Câu 2 (Điểm nổi bật nhất):</strong> Cái nào cao nhất / thấp nhất / vượt lên dẫn đầu ở cuối giai đoạn?"
            ],
            words: [
              { word: "Overall,", ipa: "/ˌəʊvərˈɔːl/", meaning: "Nhìn chung (từ mở đầu Overview chuẩn nhất)", exampleEn: "Overall, chicken consumption rose significantly, whereas beef and lamb fell.", exampleVi: "Nhìn chung, lượng tiêu thụ thịt gà tăng đáng kể, trong khi thịt bò và cừu giảm." },
              { word: "upward trend", ipa: "/ˈʌpwəd trend/", meaning: "xu hướng tăng", exampleEn: "Only chicken experienced a clear upward trend over the period.", exampleVi: "Chỉ có thịt gà ghi nhận xu hướng tăng rõ rệt trong giai đoạn này." },
              { word: "downward trend", ipa: "/ˈdaʊnwəd trend/", meaning: "xu hướng giảm", exampleEn: "Both beef and lamb followed a noticeable downward trend.", exampleVi: "Cả thịt bò và thịt cừu đều đi theo xu hướng giảm đáng chú ý." },
              { word: "overtake", ipa: "/ˌəʊvəˈteɪk/", meaning: "vượt qua, vượt lên dẫn đầu", exampleEn: "Chicken overtook beef to become the most popular meat by 2004.", exampleVi: "Thịt gà đã vượt qua thịt bò để trở thành loại thịt phổ biến nhất vào năm 2004." },
              { word: "the least popular", ipa: "/ðə liːst ˈpɒpjələ(r)/", meaning: "ít phổ biến nhất", exampleEn: "Fish remained the least popular food throughout the 25-year period.", exampleVi: "Cá vẫn là thực phẩm ít được ưa chuộng nhất trong suốt giai đoạn 25 năm." },
              { word: "while / whereas", ipa: "/waɪl/ · /ˌweərˈæz/", meaning: "trong khi đó (nối 2 vế trái ngược)", exampleEn: "Mobile calls surged, whereas local fixed-line calls stayed unchanged overall.", exampleVi: "Cuộc gọi di động tăng vọt, trong khi cuộc gọi cố định nội hạt nhìn chung không đổi." }
            ],
            exercises: [
              {
                id: "1.1",
                type: "mcq",
                title: "Chọn đoạn Overview đạt Band 6.5 cho biểu đồ Meat & Fish",
                instruction: "Dựa vào biểu đồ đường ở cột bên trái, chọn phương án đúng nhất.",
                items: [
                  {
                    num: 1,
                    prompt: "Đoạn Overview nào ĐÚNG chuẩn IELTS Task 1 nhất?",
                    choices: [
                      { key: "A", text: "Overall, chicken increased from 145g to 250g, beef dropped from 220g to 105g, and fish was 45g in 2004." },
                      { key: "B", text: "Overall, chicken was the only food that saw an upward trend, eventually overtaking beef to become the most widely eaten meat. By contrast, beef and lamb declined steadily, while fish remained the least consumed item." },
                      { key: "C", text: "Overall, people in this European country started to care more about their health, so they ate more chicken instead of red meat." },
                      { key: "D", text: "Overall, there were many changes in the consumption of fish and meat between 1979 and 2004." }
                    ],
                    answer: "B"
                  },
                  {
                    num: 2,
                    prompt: "Vì sao đáp án C bị trừ điểm nặng trong IELTS Task 1?",
                    choices: [
                      { key: "A", text: "Vì nó tự suy diễn nguyên nhân ('care more about health') không hề có trên biểu đồ." },
                      { key: "B", text: "Vì nó quá dài." },
                      { key: "C", text: "Vì dùng thì quá khứ đơn." },
                      { key: "D", text: "Vì dùng chữ 'Overall'." }
                    ],
                    answer: "A"
                  }
                ]
              },
              {
                id: "1.2",
                type: "tf",
                title: "Kiểm tra nhanh lỗi sai kinh điển ở Overview",
                instruction: "Chọn True hoặc False.",
                items: [
                  { num: 1, prompt: "Đáp án A ở câu 1.1 chưa tốt vì liệt kê quá nhiều số liệu cụ thể (145g, 250g, 220g...) trong Overview.", answer: "True" },
                  { num: 2, prompt: "Đáp án D ('there were many changes') quá chung chung, không nêu xu hướng nào tăng hay giảm nên khó lên Band 6.5.", answer: "True" },
                  { num: 3, prompt: "Nếu đã viết Overview ở đoạn 2 rồi thì cuối bài vẫn bắt buộc phải viết thêm đoạn Kết luận (Conclusion).", answer: "False" }
                ]
              }
            ]
          }
        }
      },
      phrases: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Connecting Two Key Features Smoothly",
            titleVi: "Cách ghép 2 ý nổi bật thành đoạn Overview mượt",
            nextLabel: "Tiếp: 3. Viết Overview",
            intro: "Để đạt Band 6.5 tiêu chí Coherence & Cohesion và Grammar, hãy dùng các liên từ đối lập (<strong>while, whereas, by contrast, in addition</strong>) để nối 2 xu hướng trong cùng một đoạn 2 câu.",
            bullets: [
              "<strong>Mẫu câu 1 (Đối lập tăng/giảm):</strong> <em>Overall, [A] experienced an upward trend, whereas [B] and [C] saw noticeable declines.</em>",
              "<strong>Mẫu câu 2 (Cao nhất / thấp nhất):</strong> <em>In addition, [A] overtook [B] to become the most popular category, while [D] remained the lowest throughout the period.</em>",
              "<strong>Mẫu câu 3 (Biểu đồ tĩnh không có năm):</strong> <em>Overall, [Category 1] accounted for the largest share of spending in all countries, whereas [Category 3] represented the smallest proportion.</em>"
            ],
            exercises: [
              {
                id: "2.1",
                type: "fill",
                title: "Hoàn thành khung đoạn Overview",
                instruction: "Điền 1 từ phù hợp (Overall / whereas / remained / overtook).",
                items: [
                  { num: 1, before: "", after: ", chicken was the only category that increased over the period.", answer: "Overall" },
                  { num: 2, before: "Chicken rose strongly,", after: "beef and lamb both fell steadily.", answer: "whereas", acceptedAnswers: ["while"] },
                  { num: 3, before: "By the end of the period, chicken had", after: "beef to take first place.", answer: "overtook", acceptedAnswers: ["overtaken"] },
                  { num: 4, before: "Fish", after: "the least popular food throughout the 25 years.", answer: "remained", acceptedAnswers: ["stayed"] }
                ]
              },
              {
                id: "2.2",
                type: "reorder",
                title: "Sắp xếp thành câu Overview chuẩn Band 6.5",
                instruction: "Bấm các thẻ từ theo đúng thứ tự.",
                items: [
                  {
                    num: 1,
                    tiles: ["upward", "saw", "Overall,", "trend", "chicken", "an"],
                    answer: "Overall, chicken saw an upward trend"
                  },
                  {
                    num: 2,
                    tiles: ["the", "lowest", "remained", "period", "throughout", "Fish", "the"],
                    answer: "Fish remained the lowest throughout the period"
                  }
                ]
              }
            ]
          }
        }
      },
      writing: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Practice Writing a 2-Sentence Overview",
            titleVi: "Thực hành viết đoạn Overview cho biểu đồ cột UK Phone Calls",
            nextLabel: "Bài tiếp: 03. Ngôn ngữ Xu hướng →",
            visualKey: "t1-bar-calls",
            intro: "Quan sát biểu đồ cột về số phút gọi điện thoại ở Anh (1995–2002) và viết một đoạn <strong>Overview gồm 2 câu (40–70 từ)</strong>. Nhớ: KHÔNG đưa con số cụ thể vào Overview!",
            outlineSteps: [
              { label: "Câu 1 — Xu hướng chính", en: "Local fixed-line calls rose and then fell back to their starting level, whereas national/international and mobile calls increased steadily.", vi: "Nhận xét xu hướng của cả 3 nhóm: nội hạt tăng rồi giảm về mức cũ; liên tỉnh/quốc tế và di động đều tăng liên tục." },
              { label: "Câu 2 — Cao nhất & Tăng nhanh nhất", en: "Local fixed-line calls remained the most popular type throughout, while mobile calls showed the fastest growth.", vi: "Nêu rõ hạng mục cao nhất suốt giai đoạn (Local fixed line) và hạng mục tăng bứt phá nhất (Mobiles)." }
            ],
            checklist: [
              "Có mở đầu bằng 'Overall,' hoặc 'In general,' không?",
              "Có bao quát cả 3 nhóm cuộc gọi không?",
              "Có tuyệt đối KHÔNG ghi con số (72, 90, 45...) trong Overview không?",
              "Có dùng đúng thì Quá khứ đơn (1995–2002) không?"
            ],
            modelParagraphs: [
              {
                tag: "Overview mẫu",
                sentences: [
                  {
                    id: "m-t1-2-1",
                    en: "Overall, national and international fixed-line calls and mobile phone calls both experienced steady growth, whereas local fixed-line calls rose to a peak before falling back to their original level.",
                    vi: "Nhìn chung, cả cuộc gọi cố định liên tỉnh/quốc tế và cuộc gọi di động đều tăng trưởng đều đặn, trong khi cuộc gọi cố định nội hạt tăng lên đỉnh rồi giảm trở lại mức ban đầu."
                  },
                  {
                    id: "m-t1-2-2",
                    en: "Despite this decline, local fixed-line calls remained the most widely used category throughout the period, while mobiles showed the most dramatic rate of increase.",
                    vi: "Bất chấp sự sụt giảm đó, cuộc gọi cố định nội hạt vẫn là hạng mục được sử dụng nhiều nhất trong suốt giai đoạn, còn điện thoại di động ghi nhận tốc độ tăng ấn tượng nhất."
                  }
                ]
              }
            ],
            exercises: [
              {
                id: "3.1",
                type: "writing",
                title: "Viết đoạn Overview (40–75 từ)",
                instruction: "Viết đoạn Overview gồm 2 câu cho biểu đồ UK Telephone Call Minutes (1995–2002) ở cột trái. Không ghi con số cụ thể.",
                promptBox: "Write a clear 2-sentence Overview (40–75 words) for the bar chart 'Total Telephone Call Minutes in the UK by Category (1995–2002)'. Do not include exact numbers.",
                minWords: 35,
                maxWords: 80,
                items: [{ num: 1, answer: "t1-lesson-2-overview" }]
              }
            ]
          }
        }
      }
    }
  },

  // ========================================================================
  // TRACK 1 · LESSON 03: LANGUAGE OF TRENDS (DYNAMIC CHARTS)
  // ========================================================================
  {
    id: "wr-t1-3",
    stage: 2,
    track: "foundation",
    trackLabel: "Chặng 1 · Nền tảng",
    number: "03",
    unitIndex: 3,
    titleEn: "Language of Trends (Dynamic)",
    titleVi: "Ngôn ngữ mô tả Xu hướng theo thời gian",
    description: "Làm chủ 2 cấu trúc Động từ + Trạng từ / Danh từ + Tính từ và dùng chuẩn giới từ số liệu (by, to, at, of)",
    writingTaskTitle: "Write a Trend Body Paragraph",
    writingTaskVi: "Viết 1 đoạn Body mô tả xu hướng (60–90 từ)",
    visualKey: "trend-shapes",
    sectionLabels: {
      vocabulary: { label: "Công thức & Từ vựng", labelVi: "Động từ, Danh từ & Giới từ" },
      phrases: { label: "Luyện biến đổi câu", labelVi: "Đổi Verb+Adv ↔ Adj+Noun" },
      writing: { label: "Viết đoạn Body", labelVi: "Viết đoạn mô tả xu hướng" }
    },
    sections: {
      vocabulary: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Two Essential Structures & Prepositions for Data",
            titleVi: "Hai cấu trúc cốt lõi & Giới từ số liệu không được sai",
            nextLabel: "Tiếp: 2. Luyện biến đổi câu",
            visualKey: "trend-shapes",
            intro: "Để đạt Band 6.5–7.0 khi mô tả biểu đồ có nhiều năm (Dynamic Charts), bạn chỉ cần luân phiên thật mượt <strong>2 cấu trúc câu</strong> và dùng chuẩn <strong>4 giới từ số liệu</strong> sau:",
            bullets: [
              "<strong>Cấu trúc 1 (Chủ ngữ + Động từ + Trạng từ):</strong> <em>Chicken consumption <strong>increased sharply</strong> from 145g to 250g.</em>",
              "<strong>Cấu trúc 2 (There was a/an + Tính từ + Danh từ + in + N):</strong> <em>There was a <strong>sharp increase</strong> in chicken consumption, from 145g to 250g.</em>",
              "<strong>Cấu trúc 3 (N + saw / experienced + a/an + Tính từ + Danh từ):</strong> <em>Beef consumption <strong>experienced a steady fall</strong> over the period.</em>",
              "<strong>Phân biệt giới từ TO vs BY:</strong> Tăng/giảm <strong>tới mức</strong> bao nhiêu dùng <strong>to</strong> (<em>rose from 145g <strong>to</strong> 250g</em>); tăng/giảm thêm <strong>một lượng chênh lệch</strong> bao nhiêu dùng <strong>by</strong> (<em>rose <strong>by</strong> 105g</em>)."
            ],
            table: {
              headers: ["Hướng thay đổi", "Động từ (quá khứ)", "Danh từ tương ứng", "Mức độ (Adv / Adj)"],
              rows: [
                ["Tăng", "rose / increased / grew / climbed", "a rise / an increase / growth", "sharply – sharp (mạnh)"],
                ["Tăng vọt", "surged / soared", "a surge", "dramatically – dramatic (rất mạnh)"],
                ["Giảm", "fell / dropped / declined / decreased", "a fall / a drop / a decline", "steadily – steady (đều đặn)"],
                ["Ổn định", "remained stable / stayed constant", "no significant change", "slightly – slight (nhẹ)"],
                ["Đạt đỉnh", "peaked at / reached a peak of", "a peak of", "gradually – gradual (dần dần)"]
              ]
            },
            words: [
              { word: "increase sharply", ipa: "/ɪnˈkriːs ˈʃɑːpli/", meaning: "tăng mạnh", exampleEn: "Mobile call minutes increased sharply from 3 to 45 billion.", exampleVi: "Số phút gọi di động tăng mạnh từ 3 lên 45 tỷ." },
              { word: "decline steadily", ipa: "/dɪˈklaɪn ˈstedəli/", meaning: "giảm đều đặn", exampleEn: "Lamb consumption declined steadily to 60 grams in 2004.", exampleVi: "Lượng tiêu thụ thịt cừu giảm đều đặn xuống 60 gam vào năm 2004." },
              { word: "reach a peak of", ipa: "/riːtʃ ə piːk əv/", meaning: "đạt đỉnh ở mức", exampleEn: "Local calls reached a peak of 90 billion minutes in 1999.", exampleVi: "Cuộc gọi nội hạt đạt đỉnh 90 tỷ phút vào năm 1999." },
              { word: "remain relatively stable", ipa: "/rɪˈmeɪn ˈrelətɪvli ˈsteɪbl/", meaning: "duy trì tương đối ổn định", exampleEn: "Fish consumption remained relatively stable at around 50 grams.", exampleVi: "Lượng tiêu thụ cá duy trì tương đối ổn định ở khoảng 50 gam." },
              { word: "fall by / fall to", ipa: "/fɔːl baɪ/ · /fɔːl tuː/", meaning: "giảm đi (mức chênh) / giảm xuống (mức mới)", exampleEn: "Beef consumption fell by 115 grams, dropping to 105 grams in 2004.", exampleVi: "Lượng tiêu thụ thịt bò giảm đi 115 gam, xuống còn 105 gam vào năm 2004." }
            ],
            exercises: [
              {
                id: "1.1",
                type: "matching",
                title: "Nối cụm diễn đạt với đúng giới từ đi kèm",
                instruction: "Chọn giới từ chính xác (A–D) cho từng cụm từ mô tả số liệu.",
                options: [
                  { key: "A", text: "at (ở mức đỉnh / mức ổn định)" },
                  { key: "B", text: "to (tăng/giảm tới mốc mới)" },
                  { key: "C", text: "by (tăng/giảm một lượng chênh lệch)" },
                  { key: "D", text: "of (đi sau danh từ: a rise/peak ...)" }
                ],
                items: [
                  { num: 1, prompt: "reached a peak ___ 90 billion minutes", answer: "D" },
                  { num: 2, prompt: "peaked ___ 90 billion minutes in 1999", answer: "A" },
                  { num: 3, prompt: "increased from 145g ___ 250g", answer: "B" },
                  { num: 4, prompt: "increased ___ 105g over the 25-year period", answer: "C" }
                ]
              },
              {
                id: "1.2",
                type: "mcq",
                title: "Chọn câu đúng ngữ pháp mô tả xu hướng",
                instruction: "Tránh các lỗi sai kinh điển của học viên mới (nhầm adj/adv, sai giới từ, dùng bị động cho rise/fall).",
                items: [
                  {
                    num: 1,
                    prompt: "Chọn câu viết ĐÚNG để diễn đạt 'Thịt cừu giảm mạnh':",
                    choices: [
                      { key: "A", text: "Lamb consumption was dropped sharp." },
                      { key: "B", text: "Lamb consumption dropped sharply." },
                      { key: "C", text: "Lamb consumption drop sharply." },
                      { key: "D", text: "There was a sharply drop in lamb consumption." }
                    ],
                    answer: "B"
                  },
                  {
                    num: 2,
                    prompt: "Chọn cách viết lại bằng danh từ ĐÚNG cho câu 'Mobile calls rose dramatically from 1995 to 2002':",
                    choices: [
                      { key: "A", text: "There was a dramatic rise in mobile calls from 1995 to 2002." },
                      { key: "B", text: "There was a dramatically rise of mobile calls from 1995 to 2002." },
                      { key: "C", text: "Mobile calls were a dramatic rise between 1995 and 2002." },
                      { key: "D", text: "There were dramatic rose in mobile calls from 1995 to 2002." }
                    ],
                    answer: "A"
                  }
                ]
              }
            ]
          }
        }
      },
      phrases: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Transforming Sentences for Higher Grammar Score",
            titleVi: "Biến đổi câu linh hoạt để ăn điểm Grammatical Range",
            nextLabel: "Tiếp: 3. Viết đoạn Body",
            intro: "Nếu cả đoạn Body bạn chỉ viết mãi kiểu 'A rose... B fell... C dropped...', điểm Grammar chỉ dừng ở 5.5–6.0. Chỉ cần đổi xen kẽ giữa <strong>Verb + Adv</strong>, <strong>There was a/an Adj + Noun</strong>, và thêm mệnh đề <strong>before + V-ing</strong>, bài viết lập tức đạt chuẩn Band 6.5–7.0!",
            bullets: [
              "<strong>Nối 2 xu hướng liên tiếp:</strong> <em>Local calls rose to a peak of 90 billion in 1999 <strong>before falling</strong> back to 72 billion in 2002.</em>",
              "<strong>Thay đổi chủ ngữ bằng 'The figure for...':</strong> <em><strong>The figure for</strong> beef stood at 220g in 1979.</em> (giúp tránh lặp lại từ 'consumption' quá nhiều!)."
            ],
            exercises: [
              {
                id: "2.1",
                type: "fill",
                title: "Điền đúng dạng từ và giới từ",
                instruction: "Điền 1 từ phù hợp vào chỗ trống.",
                items: [
                  { num: 1, before: "There was a", after: "(steady / steadily) decline in lamb consumption.", answer: "steady" },
                  { num: 2, before: "Local calls peaked", after: "(at / to) 90 billion minutes in 1999.", answer: "at" },
                  { num: 3, before: "Beef rose slightly in 1983 before", after: "(fall / falling) sharply to 105g.", answer: "falling" },
                  { num: 4, before: "The", after: "(figure / number) for fish stayed around 50g.", answer: "figure" }
                ]
              },
              {
                id: "2.2",
                type: "reorder",
                title: "Ghép câu mô tả xu hướng chuẩn Band 6.5",
                instruction: "Bấm các thẻ từ theo đúng thứ tự.",
                items: [
                  {
                    num: 1,
                    tiles: ["in", "was", "a", "rise", "There", "sharp", "mobile", "calls"],
                    answer: "There was a sharp rise in mobile calls"
                  },
                  {
                    num: 2,
                    tiles: ["at", "50g", "Fish", "remained", "around", "stable"],
                    answer: "Fish remained stable at around 50g"
                  }
                ]
              }
            ]
          }
        }
      },
      writing: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Write a Trend Body Paragraph (60–90 words)",
            titleVi: "Viết 1 đoạn Body mô tả xu hướng Beef & Chicken",
            nextLabel: "Bài tiếp: 04. Ngôn ngữ So sánh →",
            visualKey: "t1-line-meat",
            intro: "Dựa vào biểu đồ đường <strong>Meat &amp; Fish Consumption (1979–2004)</strong>, hãy viết riêng <strong>1 đoạn Body (60–90 từ)</strong> chỉ mô tả 2 đường <strong>Beef</strong> và <strong>Chicken</strong>, sử dụng ít nhất 2 cấu trúc câu khác nhau.",
            outlineSteps: [
              { label: "Câu 1 (Mốc đầu 1979)", en: "In 1979, beef was the most popular meat at 220g per person per week, while chicken stood much lower at 145g.", vi: "So sánh mốc xuất phát năm 1979 của Beef (220g) và Chicken (145g)." },
              { label: "Câu 2 (Xu hướng Beef)", en: "Although beef rose slightly to a peak of 240g in 1983, it then fell steadily to 105g by 2004.", vi: "Mô tả Beef tăng nhẹ lên đỉnh 240g (1983) rồi giảm đều xuống 105g (2004)." },
              { label: "Câu 3 (Xu hướng Chicken)", en: "By contrast, there was a sharp increase in chicken consumption, which overtook beef around 1989 and climbed to 250g in 2004.", vi: "Mô tả Chicken tăng mạnh, vượt qua Beef vào khoảng năm 1989 và lên 250g (2004)." }
            ],
            checklist: [
              "Đã trích dẫn chính xác số liệu mốc đầu (1979), mốc đỉnh/giao nhau và mốc cuối (2004) chưa?",
              "Có dùng đa dạng ít nhất 2 cấu trúc (Verb+Adv và There was a Adj+Noun)?",
              "Có dùng đúng thì Quá khứ đơn và giới từ (at, to, from...to, by) không?"
            ],
            modelParagraphs: [
              {
                tag: "Body mẫu (78 từ)",
                sentences: [
                  {
                    id: "m-t1-3-1",
                    en: "In 1979, beef was the most widely consumed meat at 220 grams per person per week, whereas chicken stood significantly lower at 145 grams.",
                    vi: "Vào năm 1979, thịt bò là loại thịt được tiêu thụ nhiều nhất ở mức 220 gam mỗi người một tuần, trong khi thịt gà thấp hơn đáng kể ở mức 145 gam."
                  },
                  {
                    id: "m-t1-3-2",
                    en: "After edging up to a peak of 240 grams in 1983, beef consumption fell steadily to 105 grams in 2004.",
                    vi: "Sau khi nhích nhẹ lên đỉnh 240 gam vào năm 1983, lượng tiêu thụ thịt bò giảm đều xuống còn 105 gam vào năm 2004."
                  },
                  {
                    id: "m-t1-3-3",
                    en: "By contrast, there was a sharp rise in the figure for chicken, which overtook beef around 1989 and reached 250 grams by the end of the period.",
                    vi: "Ngược lại, có một sự gia tăng mạnh ở số liệu thịt gà, vượt qua thịt bò vào khoảng năm 1989 và đạt 250 gam vào cuối giai đoạn."
                  }
                ]
              }
            ],
            exercises: [
              {
                id: "3.1",
                type: "writing",
                title: "Viết đoạn Body mô tả Beef & Chicken (60–90 từ)",
                instruction: "Viết 1 đoạn Body hoàn chỉnh mô tả xu hướng tiêu thụ Beef và Chicken từ năm 1979 đến 2004 dựa vào biểu đồ cột trái.",
                promptBox: "Write ONE body paragraph (60–90 words) describing the trends for Beef (220g in 1979 → peak 240g in 1983 → 105g in 2004) and Chicken (145g in 1979 → overtakes beef around 1989 → 250g in 2004).",
                minWords: 50,
                maxWords: 100,
                items: [{ num: 1, answer: "t1-lesson-3-body" }]
              }
            ]
          }
        }
      }
    }
  },

  // ========================================================================
  // TRACK 1 · LESSON 04: LANGUAGE OF COMPARISON & PROPORTIONS (STATIC CHARTS)
  // ========================================================================
  {
    id: "wr-t1-4",
    stage: 2,
    track: "foundation",
    trackLabel: "Chặng 1 · Nền tảng",
    number: "04",
    unitIndex: 4,
    titleEn: "Comparisons & Proportions",
    titleVi: "Ngôn ngữ So sánh & Tỷ lệ (Static Charts)",
    description: "Cách so sánh hơn/nhất, gấp lần, diễn đạt phần trăm thành phân số và nhóm số liệu khi biểu đồ chỉ có 1 năm",
    writingTaskTitle: "Write a Comparison Body Paragraph",
    writingTaskVi: "Viết 1 đoạn Body so sánh số liệu (60–90 từ)",
    visualKey: "t1-table-spending",
    sectionLabels: {
      vocabulary: { label: "Công thức & Từ vựng", labelVi: "So sánh, Gấp lần & Phần trăm" },
      phrases: { label: "Luyện ghép câu so sánh", labelVi: "Tránh liệt kê số liệu rời rạc" },
      writing: { label: "Viết đoạn Body", labelVi: "So sánh bảng chi tiêu 5 nước" }
    },
    sections: {
      vocabulary: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Never Just List Numbers — Always Compare Them!",
            titleVi: "Đừng chỉ liệt kê số liệu — Luôn đặt chúng trong phép so sánh!",
            nextLabel: "Tiếp: 2. Luyện ghép câu so sánh",
            visualKey: "t1-table-spending",
            intro: "Với biểu đồ chỉ có <strong>1 mốc thời gian</strong> (Static Table/Bar/Pie), bạn KHÔNG được dùng từ tăng/giảm (<em>increase, drop</em>). Thay vào đó, điểm Band 6.5 đến từ việc <strong>so sánh cao – thấp, gấp bao nhiêu lần và đổi phần trăm sang phân số tự nhiên</strong>.",
            bullets: [
              "<strong>Cao nhất / Đứng thứ hai:</strong> <em>Turkey recorded <strong>the highest</strong> figure at 32.14%, <strong>followed closely by</strong> Ireland at 28.91%.</em>",
              "<strong>So sánh hơn + Mức độ:</strong> <em>Spending on food in Turkey was <strong>more than twice as high as</strong> in Sweden (32.14% vs 15.77%).</em>",
              "<strong>Chiếm tỷ trọng:</strong> <em>Food and drinks <strong>accounted for / made up</strong> nearly a third of total spending in Turkey.</em>",
              "<strong>Đổi % thành phân số (tránh lặp %):</strong> 25% = <em>a quarter</em> · 33% = <em>a third</em> · 50% = <em>half</em> · 32.14% = <em>just under a third</em> · 28.91% = <em>just over a quarter</em>."
            ],
            table: {
              headers: ["Chức năng", "Cấu trúc chuẩn Band 6.5", "Ví dụ thực tế"],
              rows: [
                ["Chiếm tỷ lệ", "accounted for / made up / represented + %", "Food accounted for 32.14% of spending in Turkey."],
                ["Theo sau bởi", "..., followed by + N + at + %", "Turkey ranked first (32.14%), followed by Ireland at 28.91%."],
                ["Gấp đôi / Gấp ba", "twice as high as / three times as much as", "Turkey's food share was over twice as high as Sweden's."],
                ["Đối lập 2 nước", "..., compared with / in comparison with + %", "Italy spent 9.00% on clothing, compared with only 5.40% in Sweden."]
              ]
            },
            words: [
              { word: "account for", ipa: "/əˈkaʊnt fɔː(r)/", meaning: "chiếm (bao nhiêu %)", exampleEn: "Food and drinks accounted for almost one third of Turkish spending.", exampleVi: "Thực phẩm và đồ uống chiếm gần một phần ba chi tiêu của Thổ Nhĩ Kỳ." },
              { word: "followed closely by", ipa: "/ˈfɒləʊd ˈkləʊsli baɪ/", meaning: "theo sát ngay sau là", exampleEn: "Turkey spent the most on food, followed closely by Ireland.", exampleVi: "Thổ Nhĩ Kỳ chi nhiều nhất cho thực phẩm, theo sát ngay sau là Ireland." },
              { word: "compared with", ipa: "/kəmˈpeəd wɪð/", meaning: "so với", exampleEn: "Spain spent 18.80% on food, compared with 15.77% in Sweden.", exampleVi: "Tây Ban Nha chi 18,80% cho thực phẩm, so với 15,77% ở Thụy Điển." },
              { word: "twice as high as", ipa: "/twaɪs æz haɪ æz/", meaning: "cao gấp đôi", exampleEn: "The figure for Turkey was more than twice as high as Sweden's.", exampleVi: "Con số của Thổ Nhĩ Kỳ cao hơn gấp đôi so với Thụy Điển." },
              { word: "just under a third", ipa: "/dʒʌst ˈʌndə ə θɜːd/", meaning: "gần một phần ba (~31–32.9%)", exampleEn: "Just under a third of spending in Turkey went to food and drinks.", exampleVi: "Gần một phần ba chi tiêu tại Thổ Nhĩ Kỳ dành cho thực phẩm và đồ uống." }
            ],
            exercises: [
              {
                id: "1.1",
                type: "matching",
                title: "Đổi phần trăm sang cách diễn đạt phân số tự nhiên",
                instruction: "Nối con số phần trăm với cụm diễn đạt tương ứng.",
                options: [
                  { key: "A", text: "exactly half" },
                  { key: "B", text: "just under a third" },
                  { key: "C", text: "just over a quarter" },
                  { key: "D", text: "roughly one tenth" }
                ],
                items: [
                  { num: 1, prompt: "50%", answer: "A" },
                  { num: 2, prompt: "32.14%", answer: "B" },
                  { num: 3, prompt: "28.91%", answer: "C" },
                  { num: 4, prompt: "9.00%", answer: "D" }
                ]
              },
              {
                id: "1.2",
                type: "mcq",
                title: "Tránh lỗi sai khi viết Static Charts",
                instruction: "Chọn đáp án đúng nhất dựa trên bảng Consumer Spending (2002).",
                items: [
                  {
                    num: 1,
                    prompt: "Câu nào KHÔNG phù hợp với bảng số liệu chỉ có duy nhất năm 2002?",
                    choices: [
                      { key: "A", text: "Turkey had the largest share of food expenditure at 32.14%." },
                      { key: "B", text: "Food spending in Turkey increased sharply to 32.14%." },
                      { key: "C", text: "Italy allocated 9.00% to clothing, compared with 5.40% in Sweden." },
                      { key: "D", text: "Leisure and education represented the smallest category in all five countries." }
                    ],
                    answer: "B"
                  },
                  {
                    num: 2,
                    prompt: "Chọn câu sử dụng cấu trúc so sánh gấp lần ĐÚNG ngữ pháp:",
                    choices: [
                      { key: "A", text: "Turkey's figure was more than twice higher than Sweden's." },
                      { key: "B", text: "Turkey's figure was more than twice as high as Sweden's." },
                      { key: "C", text: "Turkey's figure was double higher than Sweden." },
                      { key: "D", text: "Turkey's figure was twice high as Sweden." }
                    ],
                    answer: "B"
                  }
                ]
              }
            ]
          }
        }
      },
      phrases: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Grouping Similar Numbers Instead of Listing Row by Row",
            titleVi: "Cách gộp nhóm số liệu để đoạn văn gọn và logic",
            nextLabel: "Tiếp: 3. Viết đoạn Body",
            intro: "Thay vì viết 5 câu rời rạc cho 5 nước, hãy gộp các nước có số liệu gần nhau vào cùng một câu bằng <strong>respectively</strong> (lần lượt là) hoặc <strong>similar proportions</strong>!",
            bullets: [
              "<strong>Dùng 'respectively' (rất hay gặp ở Band 6.5–7.0):</strong> <em>Spain, Italy and Sweden spent lower proportions on food, at 18.80%, 16.36% and 15.77% <strong>respectively</strong>.</em>",
              "<strong>Gộp các nước ngang nhau:</strong> <em>Ireland, Spain and Turkey spent <strong>very similar proportions</strong> on clothing, at around 6.5%.</em>"
            ],
            exercises: [
              {
                id: "2.1",
                type: "fill",
                title: "Điền từ nối so sánh chuẩn xác",
                instruction: "Hoàn thành các câu so sánh bảng số liệu.",
                items: [
                  { num: 1, before: "Food and drinks accounted", after: "(for / to) the largest share in every country.", answer: "for" },
                  { num: 2, before: "Turkey ranked highest at 32.14%,", after: "(followed / following) by Ireland at 28.91%.", answer: "followed" },
                  { num: 3, before: "Italy and Sweden spent 16.36% and 15.77%", after: "(respectively / similarly).", answer: "respectively" },
                  { num: 4, before: "Italy spent 9.00% on clothing, compared", after: "(with / than) only 5.40% in Sweden.", answer: "with", acceptedAnswers: ["to"] }
                ]
              },
              {
                id: "2.2",
                type: "reorder",
                title: "Sắp xếp thành câu so sánh hoàn chỉnh",
                instruction: "Bấm các thẻ từ theo đúng thứ tự.",
                items: [
                  {
                    num: 1,
                    tiles: ["the", "highest", "Turkey", "at", "proportion", "recorded", "32.14%"],
                    answer: "Turkey recorded the highest proportion at 32.14%"
                  },
                  {
                    num: 2,
                    tiles: ["compared", "with", "in", "9.00%", "Italy", "spent", "Sweden", "5.40%"],
                    answer: "Italy spent 9.00% compared with 5.40% in Sweden"
                  }
                ]
              }
            ]
          }
        }
      },
      writing: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Write a Comparison Body Paragraph (60–90 words)",
            titleVi: "Viết 1 đoạn Body so sánh cột Food/Drinks/Tobacco của 5 nước",
            nextLabel: "Chặng 2: 05. Line Graph →",
            visualKey: "t1-table-spending",
            intro: "Dựa vào bảng <strong>Consumer Spending in Five Countries (2002)</strong>, hãy viết <strong>1 đoạn Body (60–90 từ)</strong> so sánh riêng cột <strong>Food / Drinks / Tobacco</strong> của cả 5 quốc gia. Áp dụng cách chia 2 nhóm (nhóm cao vs nhóm thấp) + từ <em>respectively</em>.",
            outlineSteps: [
              { label: "Câu 1 (Nhóm cao nhất)", en: "In terms of food, drinks and tobacco, Turkey recorded the highest proportion at 32.14% (just under a third), followed closely by Ireland at 28.91%.", vi: "Gộp 2 nước dẫn đầu: Turkey (32.14%) và Ireland (28.91%)." },
              { label: "Câu 2 (Nhóm thấp hơn)", en: "By contrast, households in Spain, Italy and Sweden allocated noticeably smaller shares to this category, at 18.80%, 16.36% and 15.77% respectively.", vi: "Gộp 3 nước còn lại bằng cấu trúc 'respectively'." },
              { label: "Câu 3 (So sánh nhấn mạnh)", en: "Notably, the proportion spent on food in Turkey was more than twice as high as that in Sweden.", vi: "Chốt 1 phép so sánh gấp đôi giữa nước cao nhất (Turkey) và thấp nhất (Sweden)." }
            ],
            checklist: [
              "Tuyệt đối KHÔNG dùng từ tăng/giảm (rose, fell, increased...)?",
              "Đã nhắc đủ cả 5 quốc gia kèm số liệu chính xác chưa?",
              "Có dùng ít nhất 2 cấu trúc so sánh (followed by / respectively / twice as high as) không?"
            ],
            modelParagraphs: [
              {
                tag: "Body mẫu (75 từ)",
                sentences: [
                  {
                    id: "m-t1-4-1",
                    en: "Looking at food, drinks and tobacco, Turkey recorded the largest share at 32.14%, or just under a third of total spending, followed closely by Ireland at 28.91%.",
                    vi: "Xét về thực phẩm, đồ uống và thuốc lá, Thổ Nhĩ Kỳ ghi nhận tỷ trọng lớn nhất ở mức 32,14%, tức gần một phần ba tổng chi tiêu, theo sát ngay sau là Ireland ở mức 28,91%."
                  },
                  {
                    id: "m-t1-4-2",
                    en: "By contrast, Spain, Italy and Sweden spent noticeably lower proportions on these items, at 18.80%, 16.36% and 15.77% respectively.",
                    vi: "Ngược lại, Tây Ban Nha, Ý và Thụy Điển chi những tỷ lệ thấp hơn đáng kể cho nhóm hàng này, lần lượt ở mức 18,80%, 16,36% và 15,77%."
                  },
                  {
                    id: "m-t1-4-3",
                    en: "Notably, Turkey's figure was more than twice as high as Sweden's.",
                    vi: "Đáng chú ý là con số của Thổ Nhĩ Kỳ cao hơn gấp đôi so với Thụy Điển."
                  }
                ]
              }
            ],
            exercises: [
              {
                id: "3.1",
                type: "writing",
                title: "Viết đoạn Body so sánh cột Food/Drinks/Tobacco (60–90 từ)",
                instruction: "Viết 1 đoạn văn so sánh tỷ lệ chi tiêu cho Food/Drinks/Tobacco của cả 5 quốc gia trong bảng năm 2002 ở cột trái.",
                promptBox: "Write ONE body paragraph (60–90 words) comparing spending on Food/Drinks/Tobacco across all five countries in 2002: Turkey (32.14%), Ireland (28.91%), Spain (18.80%), Italy (16.36%), Sweden (15.77%).",
                minWords: 50,
                maxWords: 100,
                items: [{ num: 1, answer: "t1-lesson-4-body" }]
              }
            ]
          }
        }
      }
    }
  },

  // ========================================================================
  // TRACK 2 · LESSON 05: LINE GRAPH (WEEKLY MEAT & FISH CONSUMPTION)
  // ========================================================================
  {
    id: "wr-t1-5",
    stage: 2,
    track: "exam",
    trackLabel: "Chặng 2 · 7 Dạng Đề IELTS",
    number: "05",
    unitIndex: 5,
    titleEn: "Line Graph: Meat & Fish",
    titleVi: "Biểu đồ đường (Xu hướng theo năm)",
    description: "Viết bài hoàn chỉnh 150+ từ mô tả xu hướng tiêu thụ 4 loại thực phẩm trong giai đoạn 25 năm",
    writingTaskTitle: "Full Task 1 Essay: Line Graph",
    writingTaskVi: "Viết bài hoàn chỉnh 150+ từ (Biểu đồ đường)",
    visualKey: "t1-line-meat",
    isFullTask1: true,
    sectionLabels: {
      vocabulary: { label: "Biểu đồ & Từ vựng", labelVi: "Đọc biểu đồ & Chia nhóm" },
      phrases: { label: "Luyện khung bài", labelVi: "Ghép Intro, Overview & Body" },
      writing: { label: "Viết bài 150+ từ", labelVi: "Viết hoàn chỉnh + Bài mẫu 6.5" }
    },
    sections: {
      vocabulary: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "How to Group a 4-Line Graph Logically",
            titleVi: "Chiến thuật đọc & chia 2 đoạn Body cho Biểu đồ đường",
            nextLabel: "Tiếp: 2. Luyện khung bài",
            visualKey: "t1-line-meat",
            intro: "Với biểu đồ có 4 đường như trên, tuyệt đối KHÔNG tả từng năm một (1979 làm gì, 1984 làm gì...). Cách chia đoạn dễ nhất cho Band 6.5 là <strong>gom theo xu hướng / mức độ phổ biến</strong>:",
            bullets: [
              "<strong>Body 1 — Hai loại thịt chính thay đổi vị trí (Beef &amp; Chicken):</strong> Beef bắt đầu cao nhất (220g) → đỉnh 240g (1983) → giảm mạnh còn 105g. Chicken từ 145g → vượt Beef quanh năm 1989 → dẫn đầu ở 250g.",
              "<strong>Body 2 — Hai loại còn lại (Lamb &amp; Fish):</strong> Lamb giảm đều từ 150g xuống 60g. Fish thấp nhất và gần như đi ngang (60g → 45g).",
              "<strong>Thì động từ:</strong> Toàn bộ mốc năm (1979–2004) đều ở quá khứ → dùng <strong>Quá khứ đơn (Past Simple)</strong> xuyên suốt 2 đoạn Body."
            ],
            words: [
              { word: "weekly consumption", ipa: "/ˈwiːkli kənˈsʌmpʃn/", meaning: "lượng tiêu thụ hằng tuần", exampleEn: "Weekly consumption of chicken almost doubled over the 25-year period.", exampleVi: "Lượng tiêu thụ thịt gà hằng tuần gần như tăng gấp đôi trong giai đoạn 25 năm." },
              { word: "overtake (overtook)", ipa: "/ˌəʊvəˈteɪk/", meaning: "vượt qua về số lượng", exampleEn: "Chicken overtook beef around 1989.", exampleVi: "Thịt gà vượt qua thịt bò vào khoảng năm 1989." },
              { word: "edge up / rise slightly", ipa: "/edʒ ʌp/", meaning: "nhích nhẹ / tăng nhẹ", exampleEn: "Beef edged up from 220g to 240g between 1979 and 1983.", exampleVi: "Thịt bò nhích nhẹ từ 220g lên 240g trong giai đoạn 1979–1983." },
              { word: "fall by more than half", ipa: "/fɔːl baɪ mɔː ðæn hɑːf/", meaning: "giảm hơn một nửa", exampleEn: "Both beef and lamb fell by more than half by 2004.", exampleVi: "Cả thịt bò và thịt cừu đều giảm hơn một nửa vào năm 2004." },
              { word: "with minor fluctuations", ipa: "/wɪð ˈmaɪnə ˌflʌktʃuˈeɪʃnz/", meaning: "với những dao động nhỏ", exampleEn: "Fish stayed around 50g with only minor fluctuations.", exampleVi: "Cá giữ quanh mức 50g với chỉ những dao động nhỏ." }
            ],
            exercises: [
              {
                id: "1.1",
                type: "mcq",
                title: "Kiểm tra kỹ năng đọc số liệu biểu đồ đường",
                instruction: "Quan sát biểu đồ cột trái và chọn đáp án chính xác.",
                items: [
                  {
                    num: 1,
                    prompt: "Loại thực phẩm nào là duy nhất có xu hướng tăng trong cả giai đoạn 1979–2004?",
                    choices: [
                      { key: "A", text: "Beef" },
                      { key: "B", text: "Chicken" },
                      { key: "C", text: "Lamb" },
                      { key: "D", text: "Fish" }
                    ],
                    answer: "B"
                  },
                  {
                    num: 2,
                    prompt: "Vào khoảng năm nào thì Chicken bắt đầu vượt qua Beef?",
                    choices: [
                      { key: "A", text: "1979" },
                      { key: "B", text: "1984" },
                      { key: "C", text: "Around 1989" },
                      { key: "D", text: "2004" }
                    ],
                    answer: "C"
                  },
                  {
                    num: 3,
                    prompt: "Lượng tiêu thụ Lamb thay đổi như thế nào từ 1979 đến 2004?",
                    choices: [
                      { key: "A", text: "Increased from 60g to 150g" },
                      { key: "B", text: "Dropped steadily from 150g to 60g" },
                      { key: "C", text: "Remained constant at 150g" },
                      { key: "D", text: "Peaked at 240g in 1983" }
                    ],
                    answer: "B"
                  }
                ]
              }
            ]
          }
        }
      },
      phrases: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Guided Draft: Building All 4 Paragraphs",
            titleVi: "Lắp ghép câu cho đủ 4 đoạn bài Line Graph",
            nextLabel: "Tiếp: 3. Viết bài 150+ từ",
            visualKey: "t1-line-meat",
            intro: "Trước khi tự viết bài 150+ từ, hãy hoàn thành bài tập điền khuyết và ghép câu theo đúng khung 4 đoạn của bài Line Graph này.",
            exercises: [
              {
                id: "2.1",
                type: "fill",
                title: "Hoàn thành các câu then chốt trong bài mẫu",
                instruction: "Điền 1 từ chính xác vào chỗ trống.",
                items: [
                  { num: 1, before: "Overall, chicken was the only food that showed an", after: "(upward / downward) trend.", answer: "upward" },
                  { num: 2, before: "In 1979, beef stood", after: "(at / in) 220 grams per person per week.", answer: "at" },
                  { num: 3, before: "Chicken rose steadily and", after: "(overtook / overtaking) beef around 1989.", answer: "overtook" },
                  { num: 4, before: "Fish remained the", after: "(least / less) popular food throughout the period.", answer: "least" }
                ]
              },
              {
                id: "2.2",
                type: "reorder",
                title: "Sắp xếp thành câu hoàn chỉnh cho Body 2",
                instruction: "Bấm các thẻ từ theo đúng thứ tự.",
                items: [
                  {
                    num: 1,
                    tiles: ["from", "declined", "150g", "Lamb", "steadily", "to", "60g"],
                    answer: "Lamb declined steadily from 150g to 60g"
                  },
                  {
                    num: 2,
                    tiles: ["around", "stayed", "50g", "stable", "Fish", "at"],
                    answer: "Fish stayed stable at around 50g"
                  }
                ]
              }
            ]
          }
        }
      },
      writing: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Full Task 1 Essay: Line Graph (150+ words)",
            titleVi: "Viết bài hoàn chỉnh 150+ từ & Đối chiếu bài mẫu Band 6.5–7.0",
            nextLabel: "Bài tiếp: 06. Bar Chart →",
            visualKey: "t1-line-meat",
            intro: "Hãy ghép toàn bộ kỹ năng từ Chặng 1 để viết một bài IELTS Writing Task 1 hoàn chỉnh (150–210 từ) cho biểu đồ đường phía trên. Biểu đồ được ghim sẵn ở cột trái để bạn đối chiếu số liệu dễ dàng.",
            outlineSteps: [
              { label: "Đoạn 1 — Introduction (1 câu)", en: "The line graph illustrates the weekly amount of fish and three kinds of meat consumed per person in a European country from 1979 to 2004.", vi: "Paraphrase lại đề bài: đổi 'shows' → 'illustrates', 'between...and' → 'from...to'." },
              { label: "Đoạn 2 — Overview (2 câu, KHÔNG số liệu)", en: "Overall, chicken was the only food that rose, overtaking beef to become the most popular meat. Meanwhile, beef and lamb fell significantly, while fish remained the lowest.", vi: "Nêu rõ 2 xu hướng lớn + vị trí dẫn đầu và thấp nhất." },
              { label: "Đoạn 3 — Body 1 (Beef & Chicken)", en: "Beef: 220g (1979) → peak 240g (1983) → dropped to 105g (2004). Chicken: 145g (1979) → overtook beef ~1989 → climbed to 250g (2004).", vi: "Mô tả kỹ 2 đường lớn nhất kèm mốc đổi ngôi năm 1989." },
              { label: "Đoạn 4 — Body 2 (Lamb & Fish)", en: "Lamb: 150g (1979) → steady fall to 60g (2004). Fish: lowest throughout, 60g (1979) → hovered around 50g → 45g (2004).", vi: "Mô tả 2 đường còn lại ngắn gọn, chính xác." }
            ],
            checklist: [
              "Bài viết đủ từ 150 từ trở lên và chia đúng 4 đoạn rõ ràng?",
              "Overview có mở đầu bằng 'Overall,' và KHÔNG chứa con số cụ thể?",
              "Đã nêu đủ cả 4 đường (Chicken, Beef, Lamb, Fish) với số liệu mốc đầu và mốc cuối?",
              "Dùng thống nhất thì Quá khứ đơn và dùng đúng giới từ (at, from...to, by)?"
            ],
            modelParagraphs: [
              {
                tag: "Introduction",
                sentences: [
                  {
                    id: "m-t1-5-1",
                    en: "The line graph illustrates the average weekly consumption of fish and three types of meat per person in a European nation between 1979 and 2004.",
                    vi: "Biểu đồ đường minh hoạ mức tiêu thụ trung bình hằng tuần của cá và ba loại thịt tính trên mỗi người tại một quốc gia châu Âu từ năm 1979 đến năm 2004."
                  }
                ]
              },
              {
                tag: "Overview",
                sentences: [
                  {
                    id: "m-t1-5-2",
                    en: "Overall, chicken was the only category to show an upward trend, overtaking beef to become the most popular meat by the end of the period.",
                    vi: "Nhìn chung, thịt gà là hạng mục duy nhất có xu hướng tăng, vượt qua thịt bò để trở thành loại thịt phổ biến nhất vào cuối giai đoạn."
                  },
                  {
                    id: "m-t1-5-3",
                    en: "In contrast, the consumption of beef and lamb declined markedly, while fish remained the least eaten food throughout.",
                    vi: "Ngược lại, lượng tiêu thụ thịt bò và thịt cừu giảm rõ rệt, trong khi cá vẫn là thực phẩm được ăn ít nhất trong suốt giai đoạn."
                  }
                ]
              },
              {
                tag: "Body 1",
                sentences: [
                  {
                    id: "m-t1-5-4",
                    en: "In 1979, beef was the most widely consumed meat at 220 grams per person per week, whereas chicken started noticeably lower at 145 grams.",
                    vi: "Vào năm 1979, thịt bò là loại thịt được tiêu thụ nhiều nhất ở mức 220 gam mỗi người mỗi tuần, trong khi thịt gà khởi đầu thấp hơn đáng kể ở mức 145 gam."
                  },
                  {
                    id: "m-t1-5-5",
                    en: "Although beef edged up to a peak of 240 grams in 1983, it then dropped steadily to just 105 grams in 2004.",
                    vi: "Mặc dù thịt bò nhích nhẹ lên đỉnh 240 gam vào năm 1983, sau đó nó giảm đều xuống chỉ còn 105 gam vào năm 2004."
                  },
                  {
                    id: "m-t1-5-6",
                    en: "Conversely, chicken saw a sharp and continuous rise, surpassing beef around 1989 before reaching 250 grams in the final year.",
                    vi: "Ngược lại, thịt gà chứng kiến sự gia tăng mạnh mẽ và liên tục, vượt qua thịt bò vào khoảng năm 1989 trước khi đạt 250 gam vào năm cuối."
                  }
                ]
              },
              {
                tag: "Body 2",
                sentences: [
                  {
                    id: "m-t1-5-7",
                    en: "Turning to the remaining categories, lamb began at 150 grams in 1979, slightly above chicken, but fell consistently to 60 grams by 2004.",
                    vi: "Chuyển sang các hạng mục còn lại, thịt cừu khởi đầu ở mức 150 gam năm 1979, nhỉnh hơn thịt gà một chút, nhưng giảm liên tục xuống 60 gam vào năm 2004."
                  },
                  {
                    id: "m-t1-5-8",
                    en: "Meanwhile, fish consumption was the lowest throughout the 25-year period, starting at 60 grams and remaining relatively stable at around 50 grams before ending at 45 grams.",
                    vi: "Trong khi đó, lượng tiêu thụ cá thấp nhất trong suốt giai đoạn 25 năm, bắt đầu ở mức 60 gam và duy trì tương đối ổn định quanh 50 gam trước khi kết thúc ở 45 gam."
                  }
                ]
              }
            ],
            exercises: [
              {
                id: "3.1",
                type: "writing",
                title: "Bài viết IELTS Task 1 hoàn chỉnh — Line Graph",
                instruction: "Write at least 150 words summarising the information by selecting and reporting the main features, and make comparisons where relevant.",
                promptBox: "The graph shows the average weekly consumption of fish and three types of meat (chicken, beef, and lamb) per person in a European country from 1979 to 2004.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. (Write at least 150 words.)",
                minWords: 150,
                maxWords: 220,
                items: [{ num: 1, answer: "t1-essay-line-meat" }]
              }
            ]
          }
        }
      }
    }
  },

  // ========================================================================
  // TRACK 2 · LESSON 06: BAR CHART (UK TELEPHONE CALLS 1995–2002)
  // ========================================================================
  {
    id: "wr-t1-6",
    stage: 2,
    track: "exam",
    trackLabel: "Chặng 2 · 7 Dạng Đề IELTS",
    number: "06",
    unitIndex: 6,
    titleEn: "Bar Chart: UK Phone Calls",
    titleVi: "Biểu đồ cột (So sánh & Xu hướng)",
    description: "Xử lý biểu đồ cột ghép nhiều năm: cách tránh liệt kê 24 cột và chỉ chọn đúng các mốc số liệu đắt giá",
    writingTaskTitle: "Full Task 1 Essay: Bar Chart",
    writingTaskVi: "Viết bài hoàn chỉnh 150+ từ (Biểu đồ cột)",
    visualKey: "t1-bar-calls",
    isFullTask1: true,
    sectionLabels: {
      vocabulary: { label: "Biểu đồ & Từ vựng", labelVi: "Chọn số liệu & Từ vựng" },
      phrases: { label: "Luyện khung bài", labelVi: "Ghép câu mô tả đỉnh & tốc độ tăng" },
      writing: { label: "Viết bài 150+ từ", labelVi: "Viết hoàn chỉnh + Bài mẫu 6.5" }
    },
    sections: {
      vocabulary: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Don't Report All 24 Bars — Pick Key Milestones!",
            titleVi: "Mẹo xử lý Biểu đồ cột nhiều năm không bị rối",
            nextLabel: "Tiếp: 2. Luyện khung bài",
            visualKey: "t1-bar-calls",
            intro: "Biểu đồ cột này có tới 8 năm × 3 hạng mục = 24 cột! Sai lầm phổ biến nhất của học viên yếu là cố ghi số của từng năm một. Để đạt Band 6.5, bạn CHỈ cần báo cáo <strong>mốc đầu (1995), mốc đỉnh/bước ngoặt (1999) và mốc cuối (2002)</strong>!",
            bullets: [
              "<strong>Body 1 — Local fixed line (tăng rồi giảm):</strong> Bắt đầu cao nhất ở 72 tỷ phút (1995) → tăng đều lên đỉnh 90 tỷ phút (1999) → giảm trở lại đúng mức ban đầu 72 tỷ phút (2002), nhưng vẫn đứng số 1 cả giai đoạn.",
              "<strong>Body 2 — National/International &amp; Mobiles (đều tăng liên tục):</strong> National &amp; International tăng đều từ 38 lên 61 tỷ phút. Mobiles tăng bứt phá gấp 15 lần, từ chỉ 3 tỷ (1995) lên 45 tỷ (2002), đặc biệt tăng vọt từ năm 1999 trở đi."
            ],
            words: [
              { word: "call duration / call volume", ipa: "/kɔːl djuˈreɪʃn/", meaning: "thời lượng / lưu lượng cuộc gọi", exampleEn: "Total call duration rose across two of the three categories.", exampleVi: "Tổng thời lượng cuộc gọi tăng ở hai trong ba hạng mục." },
              { word: "return to its starting level", ipa: "/rɪˈtɜːn tuː ɪts ˈstɑːtɪŋ ˈlevl/", meaning: "quay trở lại mức khởi điểm", exampleEn: "Local calls peaked in 1999 before returning to their starting level.", exampleVi: "Cuộc gọi nội hạt đạt đỉnh năm 1999 trước khi quay lại mức ban đầu." },
              { word: "grow fifteenfold", ipa: "/ɡrəʊ ˌfɪfˈtiːnfəʊld/", meaning: "tăng gấp 15 lần", exampleEn: "Mobile phone usage grew fifteenfold over the eight-year period.", exampleVi: "Việc sử dụng điện thoại di động tăng gấp 15 lần trong giai đoạn 8 năm." },
              { word: "narrow the gap", ipa: "/ˈnærəʊ ðə ɡæp/", meaning: "thu hẹp khoảng cách", exampleEn: "By 2002, national calls had significantly narrowed the gap with local calls.", exampleVi: "Đến năm 2002, cuộc gọi liên tỉnh đã thu hẹp đáng kể khoảng cách với cuộc gọi nội hạt." },
              { word: "rapid acceleration", ipa: "/ˈræpɪd əkˌseləˈreɪʃn/", meaning: "sự tăng tốc nhanh chóng", exampleEn: "Mobile calls showed rapid acceleration after 1999.", exampleVi: "Cuộc gọi di động tăng tốc nhanh chóng sau năm 1999." }
            ],
            exercises: [
              {
                id: "1.1",
                type: "mcq",
                title: "Đọc hiểu nhanh các mốc số liệu quan trọng",
                instruction: "Dựa vào biểu đồ cột UK Telephone Calls (1995–2002), chọn đáp án đúng.",
                items: [
                  {
                    num: 1,
                    prompt: "Cuộc gọi cố định nội hạt (Local fixed line) đạt đỉnh vào năm nào và ở mức bao nhiêu?",
                    choices: [
                      { key: "A", text: "In 1997 at 85 billion minutes" },
                      { key: "B", text: "In 1999 at 90 billion minutes" },
                      { key: "C", text: "In 2002 at 72 billion minutes" },
                      { key: "D", text: "In 2001 at 79 billion minutes" }
                    ],
                    answer: "B"
                  },
                  {
                    num: 2,
                    prompt: "Từ 1995 đến 2002, lưu lượng cuộc gọi di động (Mobiles) tăng khoảng bao nhiêu lần (3 bn → 45 bn)?",
                    choices: [
                      { key: "A", text: "Doubled (gấp đôi)" },
                      { key: "B", text: "Tripled (gấp 3)" },
                      { key: "C", text: "Increased fifteenfold (gấp 15 lần)" },
                      { key: "D", text: "Remained unchanged" }
                    ],
                    answer: "C"
                  }
                ]
              }
            ]
          }
        }
      },
      phrases: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Guided Draft: Key Sentences for Bar Chart",
            titleVi: "Luyện viết các câu khung cho Biểu đồ cột",
            nextLabel: "Tiếp: 3. Viết bài 150+ từ",
            visualKey: "t1-bar-calls",
            intro: "Luyện tập cấu trúc 'rose to a peak before falling back to' và cấu trúc so sánh khoảng cách giữa các cột.",
            exercises: [
              {
                id: "2.1",
                type: "fill",
                title: "Hoàn thành câu mô tả Bar Chart",
                instruction: "Điền 1 từ chính xác vào chỗ trống.",
                items: [
                  { num: 1, before: "Local fixed-line calls reached a", after: "(peak / top) of 90 billion minutes in 1999.", answer: "peak" },
                  { num: 2, before: "After 1999, local calls fell back", after: "(to / at) their original figure of 72 billion.", answer: "to" },
                  { num: 3, before: "National and international calls rose steadily", after: "(from / between) 36 to 61 billion minutes.", answer: "from" },
                  { num: 4, before: "Mobile calls saw the", after: "(fastest / faster) rate of growth over the period.", answer: "fastest" }
                ]
              },
              {
                id: "2.2",
                type: "reorder",
                title: "Sắp xếp câu mô tả xu hướng tăng mạnh của Mobiles",
                instruction: "Bấm các thẻ từ theo đúng thứ tự.",
                items: [
                  {
                    num: 1,
                    tiles: ["3", "to", "Mobiles", "surged", "45", "billion", "from", "minutes"],
                    answer: "Mobiles surged from 3 to 45 billion minutes"
                  },
                  {
                    num: 2,
                    tiles: ["popular", "remained", "most", "Local", "the", "category", "calls"],
                    answer: "Local calls remained the most popular category"
                  }
                ]
              }
            ]
          }
        }
      },
      writing: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Full Task 1 Essay: Bar Chart (150+ words)",
            titleVi: "Viết bài hoàn chỉnh 150+ từ (UK Telephone Calls 1995–2002)",
            nextLabel: "Bài tiếp: 07. Pie Charts →",
            visualKey: "t1-bar-calls",
            intro: "Viết một bài IELTS Task 1 hoàn chỉnh (150–210 từ) cho biểu đồ cột UK Telephone Calls (1995–2002). Hãy chỉ chọn các mốc quan trọng (1995, 1999, 2002) và so sánh tương quan giữa 3 nhóm.",
            outlineSteps: [
              { label: "Đoạn 1 — Introduction", en: "The bar chart compares the total duration of telephone calls in the UK across three categories between 1995 and 2002.", vi: "Paraphrase lại đề bài, ghi rõ đơn vị 'billions of minutes' trong bài." },
              { label: "Đoạn 2 — Overview", en: "Overall, national/international and mobile calls grew continuously, whereas local fixed-line calls peaked midway before returning to their initial level. Local calls stayed the highest throughout, while mobiles recorded the sharpest growth.", vi: "2 câu tổng quan không số liệu." },
              { label: "Đoạn 3 — Body 1 (Local fixed line)", en: "72bn (1995) → rose steadily to peak of 90bn (1999) → declined back to 72bn (2002), still highest overall.", vi: "Tập trung mô tả đường cong tăng rồi giảm của Local calls." },
              { label: "Đoạn 4 — Body 2 (National/Int'l & Mobiles)", en: "National/Int'l: 38bn (1995) → 50bn (1999) → 61bn (2002), narrowing the gap. Mobiles: only 3bn (1995) → 13bn (1999) → jumped rapidly to 45bn (2002), a fifteenfold rise.", vi: "So sánh 2 nhóm cùng tăng và nhấn mạnh cú nhảy vọt của Mobiles." }
            ],
            checklist: [
              "Đủ 150+ từ và không liệt kê thừa thãi từng năm một?",
              "Có nêu rõ đơn vị 'billion(s) of minutes' khi trích số liệu?",
              "Có nêu đỉnh 90 billion (1999) của Local calls và mức tăng 15 lần của Mobiles?",
              "Dùng chính xác thì Quá khứ đơn cho cả giai đoạn 1995–2002?"
            ],
            modelParagraphs: [
              {
                tag: "Introduction",
                sentences: [
                  {
                    id: "m-t1-6-1",
                    en: "The bar chart compares the total duration of telephone calls in the UK, measured in billions of minutes across three categories, from 1995 to 2002.",
                    vi: "Biểu đồ cột so sánh tổng thời lượng các cuộc gọi điện thoại tại Vương quốc Anh, tính bằng tỷ phút theo ba hạng mục, từ năm 1995 đến năm 1999."
                  }
                ]
              },
              {
                tag: "Overview",
                sentences: [
                  {
                    id: "m-t1-6-2",
                    en: "Overall, both national and international fixed-line calls and mobile phone calls grew consistently, whereas local fixed-line calls rose to a peak before returning to their starting level.",
                    vi: "Nhìn chung, cả cuộc gọi cố định liên tỉnh/quốc tế và cuộc gọi di động đều tăng trưởng liên tục, trong khi cuộc gọi cố định nội hạt tăng lên đỉnh trước khi quay lại mức ban đầu."
                  },
                  {
                    id: "m-t1-6-3",
                    en: "Although local calls remained the most popular category throughout the period, mobiles experienced the fastest rate of growth.",
                    vi: "Mặc dù cuộc gọi nội hạt vẫn là hạng mục phổ biến nhất suốt giai đoạn, điện thoại di động lại ghi nhận tốc độ tăng trưởng nhanh nhất."
                  }
                ]
              },
              {
                tag: "Body 1",
                sentences: [
                  {
                    id: "m-t1-6-4",
                    en: "In 1995, local fixed-line calls led by a wide margin at 72 billion minutes, nearly double the figure for national and international calls.",
                    vi: "Vào năm 1995, cuộc gọi cố định nội hạt dẫn đầu với cách biệt lớn ở mức 72 tỷ phút, gần gấp đôi con số của cuộc gọi liên tỉnh và quốc tế."
                  },
                  {
                    id: "m-t1-6-5",
                    en: "Usage in this category increased steadily over the next four years to reach a peak of 90 billion minutes in 1999.",
                    vi: "Mức sử dụng ở hạng mục này tăng đều trong bốn năm tiếp theo để đạt đỉnh 90 tỷ phút vào năm 1999."
                  },
                  {
                    id: "m-t1-6-6",
                    en: "However, it then declined gradually each year, falling back to its original level of 72 billion minutes in 2002.",
                    vi: "Tuy nhiên, sau đó nó giảm dần mỗi năm, quay trở lại đúng mức ban đầu là 72 tỷ phút vào năm 2002."
                  }
                ]
              },
              {
                tag: "Body 2",
                sentences: [
                  {
                    id: "m-t1-6-7",
                    en: "By contrast, national and international fixed-line calls climbed smoothly from 38 billion minutes in 1995 to 61 billion in 2002, narrowing the gap with local calls.",
                    vi: "Ngược lại, cuộc gọi cố định liên tỉnh và quốc tế tăng đều từ 38 tỷ phút năm 1995 lên 61 tỷ vào năm 2002, thu hẹp khoảng cách với cuộc gọi nội hạt."
                  },
                  {
                    id: "m-t1-6-8",
                    en: "Meanwhile, mobile phone calls started at just 3 billion minutes in 1995, rose moderately to 13 billion by 1999, and then surged to 45 billion in 2002, representing a fifteenfold increase overall.",
                    vi: "Trong khi đó, cuộc gọi di động bắt đầu chỉ ở mức 3 tỷ phút năm 1995, tăng vừa phải lên 13 tỷ vào năm 1999, rồi tăng vọt lên 45 tỷ vào năm 2002, tương đương mức tăng gấp 15 lần xét trên cả giai đoạn."
                  }
                ]
              }
            ],
            exercises: [
              {
                id: "3.1",
                type: "writing",
                title: "Bài viết IELTS Task 1 hoàn chỉnh — Bar Chart",
                instruction: "Write at least 150 words summarising the UK telephone call minutes bar chart (1995–2002).",
                promptBox: "The chart shows the total number of minutes (in billions) of telephone calls in the UK, divided into three categories (Local fixed line, National & international fixed line, and Mobiles), from 1995 to 2002.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. (Write at least 150 words.)",
                minWords: 150,
                maxWords: 220,
                items: [{ num: 1, answer: "t1-essay-bar-calls" }]
              }
            ]
          }
        }
      }
    }
  },

  // ========================================================================
  // TRACK 2 · LESSON 07: PIE CHARTS (UK SCHOOL SPENDING 1981, 1991 & 2001)
  // ========================================================================
  {
    id: "wr-t1-7",
    stage: 2,
    track: "exam",
    trackLabel: "Chặng 2 · 7 Dạng Đề IELTS",
    number: "07",
    unitIndex: 7,
    titleEn: "Pie Charts: School Budget",
    titleVi: "Biểu đồ tròn (Cơ cấu tỷ trọng theo năm)",
    description: "Kết hợp ngôn ngữ tỷ trọng (account for / make up) với ngôn ngữ xu hướng khi có 3 biểu đồ tròn qua 3 năm",
    writingTaskTitle: "Full Task 1 Essay: Pie Charts",
    writingTaskVi: "Viết bài hoàn chỉnh 150+ từ (Biểu đồ tròn)",
    visualKey: "t1-pie-school",
    isFullTask1: true,
    sectionLabels: {
      vocabulary: { label: "Biểu đồ & Từ vựng", labelVi: "Tỷ trọng & Từ vựng ngân sách" },
      phrases: { label: "Luyện khung bài", labelVi: "Chia nhóm 5 hạng mục chi tiêu" },
      writing: { label: "Viết bài 150+ từ", labelVi: "Viết hoàn chỉnh + Bài mẫu 6.5" }
    },
    sections: {
      vocabulary: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "How to Organise 3 Pie Charts Without Repeating Yourself",
            titleVi: "Mẹo chia đoạn cho 3 Biểu đồ tròn (chia theo Hạng mục, không chia theo Năm)",
            nextLabel: "Tiếp: 2. Luyện khung bài",
            visualKey: "t1-pie-school",
            intro: "Khi đề cho 3 biểu đồ tròn ứng với 3 năm (1981, 1991, 2001), <strong>đừng tả theo từng năm</strong> vì bạn sẽ phải lặp lại 5 tên hạng mục tới 3 lần! Thay vào đó, hãy <strong>gom theo 2 nhóm hạng mục</strong>:",
            bullets: [
              "<strong>Body 1 — Chi phí Lương (Staff pay: 2 hạng mục lớn nhất):</strong> <em>Teachers' salaries</em> luôn chiếm tỷ trọng lớn nhất (40% → đỉnh 50% năm 1991 → 45% năm 2001). Ngược lại, <em>Other workers' salaries</em> giảm liên tục từ 28% → 22% → 15%.",
              "<strong>Body 2 — Ba hạng mục cơ sở vật chất &amp; bảo hiểm:</strong> <em>Equipment &amp; furniture</em> giảm mạnh từ 15% xuống 5% (1991) rồi bật tăng lên 23% (2001). <em>Books &amp; resources</em> tăng nhẹ lên 20% rồi giảm còn 9%. <em>Insurance</em> nhỏ nhất nhưng tăng gấp 4 lần (2% → 3% → 8%)."
            ],
            words: [
              { word: "account for / make up", ipa: "/əˈkaʊnt fɔː(r)/", meaning: "chiếm tỷ trọng", exampleEn: "Teachers' salaries accounted for half of total spending in 1991.", exampleVi: "Lương giáo viên chiếm một nửa tổng chi tiêu vào năm 1991." },
              { word: "the single largest share", ipa: "/ðə ˈsɪŋɡl ˈlɑːdʒɪst ʃeə(r)/", meaning: "phần tỷ trọng đơn lẻ lớn nhất", exampleEn: "Teachers' pay represented the single largest share in all three years.", exampleVi: "Lương giáo viên chiếm tỷ trọng đơn lẻ lớn nhất trong cả ba năm." },
              { word: "quadruple", ipa: "/kwɒˈdruːpl/", meaning: "tăng gấp 4 lần", exampleEn: "Spending on insurance quadrupled from 2% in 1981 to 8% in 2001.", exampleVi: "Chi tiêu cho bảo hiểm tăng gấp 4 lần từ 2% năm 1981 lên 8% năm 2001." },
              { word: "rebound / bounce back", ipa: "/rɪˈbaʊnd/", meaning: "bật tăng trở lại", exampleEn: "Equipment spending dropped to 5% in 1991 before rebounding to 23% in 2001.", exampleVi: "Chi tiêu cho thiết bị giảm xuống 5% năm 1991 trước khi bật tăng lên 23% năm 2001." },
              { word: "budget allocation", ipa: "/ˈbʌdʒɪt ˌæləˈkeɪʃn/", meaning: "sự phân bổ ngân sách", exampleEn: "The charts show changes in annual budget allocation at a UK school.", exampleVi: "Các biểu đồ cho thấy sự thay đổi phân bổ ngân sách hằng năm tại một trường học ở Anh." }
            ],
            exercises: [
              {
                id: "1.1",
                type: "mcq",
                title: "Phân tích nhanh 3 biểu đồ tròn ngân sách trường học",
                instruction: "Dựa vào 3 biểu đồ tròn (1981, 1991, 2001) ở cột trái.",
                items: [
                  {
                    num: 1,
                    prompt: "Hạng mục nào luôn chiếm tỷ trọng LỚN NHẤT trong cả 3 năm?",
                    choices: [
                      { key: "A", text: "Other workers' salaries" },
                      { key: "B", text: "Teachers' salaries" },
                      { key: "C", text: "Furniture and equipment" },
                      { key: "D", text: "Resources (e.g. books)" }
                    ],
                    answer: "B"
                  },
                  {
                    num: 2,
                    prompt: "Tỷ trọng chi cho Insurance thay đổi như thế nào từ 1981 (2%) đến 2001 (8%)?",
                    choices: [
                      { key: "A", text: "It fell by half." },
                      { key: "B", text: "It quadrupled (increased fourfold)." },
                      { key: "C", text: "It stayed completely unchanged." },
                      { key: "D", text: "It became the largest spending category." }
                    ],
                    answer: "B"
                  }
                ]
              }
            ]
          }
        }
      },
      phrases: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Guided Draft: Describing Proportions Over Time",
            titleVi: "Luyện ghép câu mô tả tỷ trọng thay đổi qua 3 mốc năm",
            nextLabel: "Tiếp: 3. Viết bài 150+ từ",
            visualKey: "t1-pie-school",
            intro: "Khi tả biểu đồ tròn có nhiều năm, hãy dùng đơn vị <strong>percentage points</strong> hoặc nói rõ <strong>from X% to Y%</strong> để tránh hiểu nhầm.",
            exercises: [
              {
                id: "2.1",
                type: "fill",
                title: "Hoàn thành câu mô tả Pie Charts",
                instruction: "Điền 1 từ chính xác vào chỗ trống.",
                items: [
                  { num: 1, before: "Teachers' salaries made", after: "(up / of) exactly half of the budget in 1991.", answer: "up" },
                  { num: 2, before: "Other workers' salaries fell", after: "(steadily / sharp) from 28% in 1981 to 15% in 2001.", answer: "steadily" },
                  { num: 3, before: "Insurance remained the", after: "(smallest / smaller) cost in all three years.", answer: "smallest" },
                  { num: 4, before: "Equipment spending", after: "(rebounded / reduced) sharply to 23% in 2001.", answer: "rebounded" }
                ]
              },
              {
                id: "2.2",
                type: "reorder",
                title: "Sắp xếp câu so sánh chi phí bảo hiểm",
                instruction: "Bấm các thẻ từ theo đúng thứ tự.",
                items: [
                  {
                    num: 1,
                    tiles: ["quadrupled", "from", "Insurance", "to", "2%", "8%", "spending"],
                    answer: "Insurance spending quadrupled from 2% to 8%"
                  }
                ]
              }
            ]
          }
        }
      },
      writing: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Full Task 1 Essay: Pie Charts (150+ words)",
            titleVi: "Viết bài hoàn chỉnh 150+ từ (UK School Spending)",
            nextLabel: "Bài tiếp: 08. Table →",
            visualKey: "t1-pie-school",
            intro: "Viết bài hoàn chỉnh 150–210 từ cho 3 biểu đồ tròn ngân sách trường học (1981, 1991, 2001). Chia Body 1 cho 2 khoản lương và Body 2 cho 3 khoản còn lại.",
            outlineSteps: [
              { label: "Đoạn 1 — Introduction", en: "The three pie charts illustrate how a secondary school in the UK allocated its annual budget across five areas in 1981, 1991 and 2001.", vi: "Paraphrase đề bài, nêu rõ 5 hạng mục và 3 mốc năm." },
              { label: "Đoạn 2 — Overview", en: "Overall, teachers' salaries accounted for the largest share in every year, whereas insurance consistently made up the smallest proportion. Meanwhile, spending on other workers fell steadily, while equipment and insurance saw notable growth by 2001.", vi: "Nêu rõ lớn nhất, nhỏ nhất và những thay đổi nổi bật nhất." },
              { label: "Đoạn 3 — Body 1 (Salaries)", en: "Teachers' salaries: 40% (1981) → peaked at 50% (1991) → 45% (2001). Other workers' salaries: dropped continuously 28% → 22% → 15%.", vi: "Gộp 2 khoản lương thành Body 1." },
              { label: "Đoạn 4 — Body 2 (Equipment, Resources & Insurance)", en: "Equipment: 15% → dropped to 5% (1991) → rebounded to 23% (2001). Resources (e.g. books): 15% → 20% → 9%. Insurance: quadrupled from 2% to 8%.", vi: "Gộp 3 khoản còn lại thành Body 2." }
            ],
            checklist: [
              "Đã chia Body theo nhóm hạng mục thay vì liệt kê từng năm?",
              "Đã báo cáo đủ cả 5 hạng mục trong cả 3 năm (1981, 1991, 2001)?",
              "Có dùng linh hoạt 'accounted for / made up / half / quadrupled'?",
              "Đủ tối thiểu 150 từ và dùng thống nhất thì Quá khứ đơn?"
            ],
            modelParagraphs: [
              {
                tag: "Introduction",
                sentences: [
                  {
                    id: "m-t1-7-1",
                    en: "The three pie charts compare how a secondary school in the UK distributed its annual expenditure across five categories in 1981, 1991 and 2001.",
                    vi: "Ba biểu đồ tròn so sánh cách một trường trung học ở Anh phân bổ chi tiêu hằng năm cho năm hạng mục vào các năm 1981, 1991 và 2001."
                  }
                ]
              },
              {
                tag: "Overview",
                sentences: [
                  {
                    id: "m-t1-7-2",
                    en: "Overall, teachers' salaries consistently accounted for the single largest share of the budget, whereas insurance always represented the smallest cost.",
                    vi: "Nhìn chung, lương giáo viên luôn chiếm tỷ trọng đơn lẻ lớn nhất trong ngân sách, trong khi bảo hiểm luôn là khoản chi nhỏ nhất."
                  },
                  {
                    id: "m-t1-7-3",
                    en: "Over the 20-year period, the proportion spent on other workers fell steadily, while equipment and insurance both gained a larger share by 2001.",
                    vi: "Trong giai đoạn 20 năm, tỷ trọng chi cho nhân viên khác giảm đều đặn, trong khi thiết bị và bảo hiểm đều chiếm tỷ trọng lớn hơn vào năm 2001."
                  }
                ]
              },
              {
                tag: "Body 1",
                sentences: [
                  {
                    id: "m-t1-7-4",
                    en: "Looking first at staff costs, teachers' salaries made up 40% of total spending in 1981 before rising to exactly half of the budget in 1991.",
                    vi: "Xét trước về chi phí nhân sự, lương giáo viên chiếm 40% tổng chi tiêu năm 1981 trước khi tăng lên đúng một nửa ngân sách vào năm 1991."
                  },
                  {
                    id: "m-t1-7-5",
                    en: "Although this figure eased slightly to 45% in 2001, it still exceeded all other categories by a wide margin.",
                    vi: "Mặc dù con số này giảm nhẹ xuống 45% năm 2001, nó vẫn vượt xa tất cả các hạng mục khác."
                  },
                  {
                    id: "m-t1-7-6",
                    en: "By contrast, spending on other workers declined continuously, dropping from 28% in 1981 to 22% in 1991 and down to 15% in 2001.",
                    vi: "Ngược lại, chi tiêu cho nhân viên khác giảm liên tục, từ 28% năm 1981 xuống 22% năm 1991 và chỉ còn 15% năm 2001."
                  }
                ]
              },
              {
                tag: "Body 2",
                sentences: [
                  {
                    id: "m-t1-7-7",
                    en: "Turning to non-salary costs, equipment and furniture accounted for 15% in 1981, dropped sharply to 5% in 1991, and then rebounded dramatically to 23% in 2001.",
                    vi: "Chuyển sang các chi phí ngoài lương, thiết bị và nội thất chiếm 15% năm 1981, giảm mạnh xuống 5% năm 1991, rồi bật tăng mạnh mẽ lên 23% năm 2001."
                  },
                  {
                    id: "m-t1-7-8",
                    en: "Resources such as books followed the opposite pattern, increasing from 15% to 20% in 1991 before falling to 9% a decade later.",
                    vi: "Sách và tài liệu đi theo chiều ngược lại, tăng từ 15% lên 20% năm 1991 trước khi giảm xuống 9% một thập kỷ sau đó."
                  },
                  {
                    id: "m-t1-7-9",
                    en: "Finally, although insurance remained the smallest area of spending, its share quadrupled from just 2% in 1981 to 3% in 1991 and 8% in 2001.",
                    vi: "Cuối cùng, dù bảo hiểm vẫn là khoản chi nhỏ nhất, tỷ trọng của nó đã tăng gấp 4 lần từ chỉ 2% năm 1981 lên 3% năm 1991 và 8% năm 2001."
                  }
                ]
              }
            ],
            exercises: [
              {
                id: "3.1",
                type: "writing",
                title: "Bài viết IELTS Task 1 hoàn chỉnh — Pie Charts",
                instruction: "Write at least 150 words comparing annual UK secondary school spending across 1981, 1991 and 2001.",
                promptBox: "The three pie charts below show the changes in annual spending by a UK secondary school in 1981, 1991 and 2001 across five categories.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. (Write at least 150 words.)",
                minWords: 150,
                maxWords: 220,
                items: [{ num: 1, answer: "t1-essay-pie-school" }]
              }
            ]
          }
        }
      }
    }
  },

  // ========================================================================
  // TRACK 2 · LESSON 08: TABLE (CONSUMER SPENDING IN 5 COUNTRIES 2002)
  // ========================================================================
  {
    id: "wr-t1-8",
    stage: 2,
    track: "exam",
    trackLabel: "Chặng 2 · 7 Dạng Đề IELTS",
    number: "08",
    unitIndex: 8,
    titleEn: "Table: Consumer Spending",
    titleVi: "Bảng số liệu tĩnh (So sánh 5 quốc gia)",
    description: "Áp dụng toàn bộ ngôn ngữ so sánh (Bài 04) vào đề Table 15 ô số liệu để viết gọn, logic và không bỏ sót điểm nổi bật",
    writingTaskTitle: "Full Task 1 Essay: Table",
    writingTaskVi: "Viết bài hoàn chỉnh 150+ từ (Bảng số liệu)",
    visualKey: "t1-table-spending",
    isFullTask1: true,
    sectionLabels: {
      vocabulary: { label: "Biểu đồ & Từ vựng", labelVi: "Đọc bảng & Tìm cực trị" },
      phrases: { label: "Luyện khung bài", labelVi: "Chia 2 Body theo cột hạng mục" },
      writing: { label: "Viết bài 150+ từ", labelVi: "Viết hoàn chỉnh + Bài mẫu 6.5" }
    },
    sections: {
      vocabulary: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "The Column-by-Column Strategy for Static Tables",
            titleVi: "Chiến thuật đọc Bảng số liệu theo Cột (hạng mục)",
            nextLabel: "Tiếp: 2. Luyện khung bài",
            visualKey: "t1-table-spending",
            intro: "Đứng trước bảng 5 hàng × 3 cột = 15 con số, học viên yếu rất dễ bị loạn. Mẹo cực đơn giản: <strong>nhìn theo CỘT để khoanh tròn số lớn nhất và số nhỏ nhất ở mỗi cột</strong>!",
            bullets: [
              "<strong>Cột 1 (Food/Drinks/Tobacco — lớn nhất ở cả 5 nước):</strong> Cao nhất Turkey (32.14%) &amp; Ireland (28.91%); thấp hơn nhiều là Spain (18.80%), Italy (16.36%) và Sweden (15.77%) → đưa vào <strong>Body 1</strong>.",
              "<strong>Cột 2 (Clothing/Footwear):</strong> Italy dẫn đầu rõ rệt (9.00%), Sweden thấp nhất (5.40%), 3 nước còn lại ngang nhau quanh 6.51%–6.63% → đưa vào <strong>Body 2</strong>.",
              "<strong>Cột 3 (Leisure/Education — nhỏ nhất ở cả 5 nước):</strong> Cao nhất Turkey (4.35%), theo sau là Sweden (3.22%) &amp; Italy (3.20%), thấp nhất Spain (1.98%) &amp; Ireland (2.21%) → gộp vào <strong>Body 2</strong>."
            ],
            words: [
              { word: "consumer expenditure", ipa: "/kənˈsjuːmə ɪkˈspendɪtʃə(r)/", meaning: "chi tiêu tiêu dùng", exampleEn: "The table compares consumer expenditure across five European nations.", exampleVi: "Bảng số liệu so sánh chi tiêu tiêu dùng tại năm quốc gia châu Âu." },
              { word: "by far the largest", ipa: "/baɪ fɑː ðə ˈlɑːdʒɪst/", meaning: "lớn nhất một cách vượt trội", exampleEn: "Food and drinks made up by far the largest share in every country.", exampleVi: "Thực phẩm và đồ uống chiếm tỷ trọng lớn nhất vượt trội ở mọi quốc gia." },
              { word: "allocate ... to", ipa: "/ˈæləkeɪt tuː/", meaning: "phân bổ (ngân sách) cho", exampleEn: "Italian households allocated 9.00% of their spending to clothing.", exampleVi: "Các hộ gia đình Ý phân bổ 9,00% chi tiêu cho quần áo." },
              { word: "similar proportions", ipa: "/ˈsɪmələ prəˈpɔːʃnz/", meaning: "tỷ lệ tương đương nhau", exampleEn: "Turkey, Ireland and Spain spent similar proportions on clothing.", exampleVi: "Thổ Nhĩ Kỳ, Ireland và Tây Ban Nha chi những tỷ lệ tương đương nhau cho quần áo." },
              { word: "at the other end of the scale", ipa: "/æt ði ˈʌðə end əv ðə skeɪl/", meaning: "ở đầu bên kia của bảng xếp hạng", exampleEn: "At the other end of the scale, Spain spent only 1.98% on leisure.", exampleVi: "Ở đầu bên kia bảng xếp hạng, Tây Ban Nha chỉ chi 1,98% cho giải trí." }
            ],
            exercises: [
              {
                id: "1.1",
                type: "mcq",
                title: "Khoanh tròn nhanh cực trị của bảng số liệu",
                instruction: "Dựa vào bảng Consumer Spending (2002) ở cột trái.",
                items: [
                  {
                    num: 1,
                    prompt: "Quốc gia nào chi tỷ lệ CAO NHẤT cho Clothing / Footwear?",
                    choices: [
                      { key: "A", text: "Turkey (6.63%)" },
                      { key: "B", text: "Italy (9.00%)" },
                      { key: "C", text: "Ireland (6.43%)" },
                      { key: "D", text: "Sweden (5.40%)" }
                    ],
                    answer: "B"
                  },
                  {
                    num: 2,
                    prompt: "Quốc gia nào chi tỷ lệ THẤP NHẤT cho Leisure / Education?",
                    choices: [
                      { key: "A", text: "Spain (1.98%)" },
                      { key: "B", text: "Ireland (2.21%)" },
                      { key: "C", text: "Sweden (3.22%)" },
                      { key: "D", text: "Turkey (4.35%)" }
                    ],
                    answer: "A"
                  }
                ]
              }
            ]
          }
        }
      },
      phrases: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Guided Draft: Grouping Clothing & Leisure in Body 2",
            titleVi: "Luyện ghép câu Body 2 cho 2 cột Clothing & Leisure",
            nextLabel: "Tiếp: 3. Viết bài 150+ từ",
            visualKey: "t1-table-spending",
            intro: "Hoàn thành các câu mẫu để nắm chắc cách gộp 2 cột còn lại thật mạch lạc mà không bị rối số liệu.",
            exercises: [
              {
                id: "2.1",
                type: "fill",
                title: "Hoàn thành câu so sánh bảng số liệu",
                instruction: "Điền 1 từ chính xác vào chỗ trống.",
                items: [
                  { num: 1, before: "Food and drinks made up by", after: "(far / much) the largest proportion in every country.", answer: "far" },
                  { num: 2, before: "Italy allocated 9.00%", after: "(to / for) clothing and footwear, the highest figure in this column.", answer: "to" },
                  { num: 3, before: "Turkey, Ireland and Spain recorded", after: "(similar / same) shares of around 6.43%.", answer: "similar" },
                  { num: 4, before: "Spending on leisure was lowest in Spain,", after: "(at / in) just 1.98%.", answer: "at" }
                ]
              }
            ]
          }
        }
      },
      writing: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Full Task 1 Essay: Table (150+ words)",
            titleVi: "Viết bài hoàn chỉnh 150+ từ (Consumer Spending 2002)",
            nextLabel: "Bài tiếp: 09. Process Diagram →",
            visualKey: "t1-table-spending",
            intro: "Viết bài IELTS Writing Task 1 hoàn chỉnh (150–210 từ) cho bảng số liệu chi tiêu tiêu dùng tại 5 quốc gia năm 2002. Nhớ: chỉ có 1 năm 2002 → KHÔNG dùng từ tăng/giảm!",
            outlineSteps: [
              { label: "Đoạn 1 — Introduction", en: "The table compares the percentage of household spending on three groups of goods and services in five countries in 2002.", vi: "Paraphrase đề bài, có thể liệt kê tên 5 nước." },
              { label: "Đoạn 2 — Overview", en: "Overall, food, drinks and tobacco accounted for by far the largest share in every country, whereas leisure and education consistently made up the smallest proportion. In addition, Turkey generally recorded the highest spending figures overall.", vi: "Nêu rõ cột lớn nhất, cột nhỏ nhất và nước nổi bật nhất." },
              { label: "Đoạn 3 — Body 1 (Food/Drinks/Tobacco)", en: "Turkey highest (32.14%), followed by Ireland (28.91%). Spain (18.80%), Italy (16.36%) and Sweden (15.77%) were much lower — Turkey was over twice Sweden's figure.", vi: "Gộp nhóm cao và nhóm thấp + phép so sánh gấp đôi." },
              { label: "Đoạn 4 — Body 2 (Clothing & Leisure)", en: "Clothing: Italy led (9.00%), Sweden lowest (5.40%), other three ~6.4–6.63%. Leisure: Turkey highest (4.35%), Sweden 3.22% & Italy 3.20%, Ireland 2.21% and Spain lowest at 1.98%.", vi: "Mô tả gọn cả 2 cột còn lại bằng cách gộp nhóm." }
            ],
            checklist: [
              "Tuyệt đối KHÔNG dùng động từ xu hướng (rose, dropped, increased...)?",
              "Có nêu rõ cột lớn nhất (Food) và cột nhỏ nhất (Leisure) trong Overview?",
              "Đã có đủ số liệu của cả 5 nước và có phép so sánh giữa các nước?",
              "Đủ tối thiểu 150 từ và dùng thống nhất thì Quá khứ đơn (năm 2002)?"
            ],
            modelParagraphs: [
              {
                tag: "Introduction",
                sentences: [
                  {
                    id: "m-t1-8-1",
                    en: "The table compares the proportion of national household spending allocated to three categories of goods and services in Ireland, Italy, Spain, Sweden and Turkey in 2002.",
                    vi: "Bảng số liệu so sánh tỷ trọng chi tiêu hộ gia đình quốc gia được phân bổ cho ba nhóm hàng hóa và dịch vụ tại Ireland, Ý, Tây Ban Nha, Thụy Điển và Thổ Nhĩ Kỳ vào năm 2002."
                  }
                ]
              },
              {
                tag: "Overview",
                sentences: [
                  {
                    id: "m-t1-8-2",
                    en: "Overall, food, drinks and tobacco accounted for by far the largest share of consumer expenditure in all five countries, whereas leisure and education consistently represented the smallest proportion.",
                    vi: "Nhìn chung, thực phẩm, đồ uống và thuốc lá chiếm tỷ trọng lớn nhất vượt trội trong chi tiêu tiêu dùng ở cả năm quốc gia, trong khi giải trí và giáo dục luôn chiếm tỷ lệ nhỏ nhất."
                  },
                  {
                    id: "m-t1-8-3",
                    en: "It is also clear that Turkish households spent the highest proportions in two of the three categories.",
                    vi: "Cũng có thể thấy rõ rằng các hộ gia đình Thổ Nhĩ Kỳ chi tỷ trọng cao nhất ở hai trong ba hạng mục."
                  }
                ]
              },
              {
                tag: "Body 1",
                sentences: [
                  {
                    id: "m-t1-8-4",
                    en: "In terms of food, drinks and tobacco, Turkey recorded the highest figure at 32.14%, or nearly a third of total spending, followed closely by Ireland at 28.91%.",
                    vi: "Xét về thực phẩm, đồ uống và thuốc lá, Thổ Nhĩ Kỳ ghi nhận mức cao nhất là 32,14%, tức gần một phần ba tổng chi tiêu, theo sát ngay sau là Ireland ở mức 28,91%."
                  },
                  {
                    id: "m-t1-8-5",
                    en: "By contrast, consumers in Spain, Italy and Sweden allocated considerably smaller shares to this category, at 18.80%, 16.36% and 15.77% respectively.",
                    vi: "Ngược lại, người tiêu dùng ở Tây Ban Nha, Ý và Thụy Điển dành tỷ trọng nhỏ hơn đáng kể cho hạng mục này, lần lượt là 18,80%, 16,36% và 15,77%."
                  },
                  {
                    id: "m-t1-8-6",
                    en: "Notably, Turkey's proportion was more than twice as high as Sweden's.",
                    vi: "Đáng chú ý là tỷ lệ của Thổ Nhĩ Kỳ cao hơn gấp đôi so với Thụy Điển."
                  }
                ]
              },
              {
                tag: "Body 2",
                sentences: [
                  {
                    id: "m-t1-8-7",
                    en: "For clothing and footwear, Italy led at 9.00%, compared with the lowest figure of 5.40% in Sweden, while Turkey, Ireland and Spain spent very similar proportions of between 6.51% and 6.63%.",
                    vi: "Đối với quần áo và giày dép, Ý dẫn đầu ở mức 9,00%, so với mức thấp nhất là 5,40% ở Thụy Điển, trong khi Thổ Nhĩ Kỳ, Ireland và Tây Ban Nha chi những tỷ lệ rất gần nhau từ 6,51% đến 6,63%."
                  },
                  {
                    id: "m-t1-8-8",
                    en: "Finally, expenditure on leisure and education was under 5% everywhere, led by Turkey at 4.35%, followed by Sweden (3.22%) and Italy (3.20%), while Ireland (2.21%) and Spain (1.98%) spent the least.",
                    vi: "Cuối cùng, chi tiêu cho giải trí và giáo dục đều dưới 5% ở mọi nơi, dẫn đầu là Thổ Nhĩ Kỳ ở mức 4,35%, tiếp theo là Thụy Điển (3,22%) và Ý (3,20%), trong khi Ireland (2,21%) và Tây Ban Nha (1,98%) chi ít nhất."
                  }
                ]
              }
            ],
            exercises: [
              {
                id: "3.1",
                type: "writing",
                title: "Bài viết IELTS Task 1 hoàn chỉnh — Table",
                instruction: "Write at least 150 words comparing national consumer spending across five countries in 2002.",
                promptBox: "The table gives information on the share of household consumer spending on different items in five different countries in 2002.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. (Write at least 150 words.)",
                minWords: 150,
                maxWords: 220,
                items: [{ num: 1, answer: "t1-essay-table-spending" }]
              }
            ]
          }
        }
      }
    }
  },

  // ========================================================================
  // TRACK 2 · LESSON 09: PROCESS DIAGRAM (SUGAR MANUFACTURING)
  // ========================================================================
  {
    id: "wr-t1-9",
    stage: 2,
    track: "exam",
    trackLabel: "Chặng 2 · 7 Dạng Đề IELTS",
    number: "09",
    unitIndex: 9,
    titleEn: "Process: Making Sugar",
    titleVi: "Quy trình sản xuất (Process Diagram)",
    description: "Làm chủ câu Bị động Hiện tại đơn (is/are + V3) và từ nối trình tự (First, Next, Once, Finally) cho bài Process 7 bước",
    writingTaskTitle: "Full Task 1 Essay: Process Diagram",
    writingTaskVi: "Viết bài hoàn chỉnh 150+ từ (Quy trình sản xuất đường)",
    visualKey: "t1-process-sugar",
    isFullTask1: true,
    sectionLabels: {
      vocabulary: { label: "Biểu đồ & Từ vựng", labelVi: "Câu bị động & Từ nối bước" },
      phrases: { label: "Luyện khung bài", labelVi: "Nối 7 bước không bị đứt gãy" },
      writing: { label: "Viết bài 150+ từ", labelVi: "Viết hoàn chỉnh + Bài mẫu 6.5" }
    },
    sections: {
      vocabulary: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "The Golden Formula for Process Diagrams",
            titleVi: "Công thức vàng viết dạng Quy trình (không hề khó như bạn nghĩ!)",
            nextLabel: "Tiếp: 2. Luyện khung bài",
            visualKey: "t1-process-sugar",
            intro: "Nhiều học viên sợ dạng Process, nhưng thực tế đây là dạng <strong>dễ ăn điểm nhất</strong> vì mọi thứ đều đi theo thứ tự 1 → 7 và bạn không cần xử lý số liệu phức tạp! Chỉ cần nhớ 3 quy tắc:",
            bullets: [
              "<strong>Thì &amp; Thể:</strong> Dùng <strong>Hiện tại đơn Bị động (is / are + V3/ed)</strong> cho các bước máy móc/con người tác động (<em>is harvested, is crushed, is heated</em>) và Chủ động cho quá trình tự nhiên (<em>grow, becomes</em>).",
              "<strong>Overview của Process:</strong> Luôn nêu <strong>(1) tổng số bước (7 stages)</strong>, <strong>(2) điểm bắt đầu</strong> (growing sugar cane) và <strong>(3) thành phẩm cuối cùng</strong> (dried and cooled sugar).",
              "<strong>Chia 2 Body tự nhiên:</strong> Body 1 tả các bước ngoài đồng &amp; tạo nước mía sạch (Bước 1–4); Body 2 tả các bước xử lý nhiệt &amp; tách tinh thể trong nhà máy (Bước 5–7)."
            ],
            table: {
              headers: ["Từ nối trình tự", "Cấu trúc ghép 2 bước (Band 6.5+)", "Ví dụ"],
              rows: [
                ["First / Initially", "The process begins when...", "The process begins when sugar canes are grown for 12 to 18 months."],
                ["Next / Following this", "After that, + S + is/are + V3", "Next, the canes are crushed to extract raw juice."],
                ["Once / After + mệnh đề", "Once [Bước A xong], [Bước B]", "Once the juice is purified, it is heated in an evaporator."],
                ["Finally / In the final stage", "Before being + V3", "Finally, the crystals are dried and cooled before being ready for use."]
              ]
            },
            words: [
              { word: "harvest", ipa: "/ˈhɑːvɪst/", meaning: "thu hoạch", exampleEn: "Mature canes are harvested either by machine or by hand.", exampleVi: "Mía trưởng thành được thu hoạch bằng máy hoặc bằng tay." },
              { word: "crush / extract", ipa: "/krʌʃ/ · /ɪkˈstrækt/", meaning: "ép nát / chiết xuất", exampleEn: "The stalks are crushed in a machine to extract the juice.", exampleVi: "Thân mía được ép trong máy để lấy nước mía." },
              { word: "purify", ipa: "/ˈpjʊərɪfaɪ/", meaning: "lọc sạch, tinh chế", exampleEn: "The raw juice is purified by passing through a limestone filter.", exampleVi: "Nước mía thô được lọc sạch bằng cách đi qua bộ lọc đá vôi." },
              { word: "evaporate / evaporator", ipa: "/ɪˈvæpəreɪt/", meaning: "làm bay hơi / thiết bị cô đặc", exampleEn: "The juice is heated in an evaporator until it becomes thick syrup.", exampleVi: "Nước mía được đun nóng trong nồi cô đặc cho đến khi thành si-rô sánh." },
              { word: "separate ... from", ipa: "/ˈsepəreɪt frɒm/", meaning: "tách ... khỏi ...", exampleEn: "A centrifuge spins the syrup to separate sugar crystals from liquid.", exampleVi: "Máy ly tâm quay si-rô để tách tinh thể đường khỏi chất lỏng." }
            ],
            exercises: [
              {
                id: "1.1",
                type: "matching",
                title: "Nối giai đoạn quy trình với động từ bị động tương ứng",
                instruction: "Chọn mô tả đúng (A–D) cho từng bước sản xuất đường.",
                options: [
                  { key: "A", text: "is passed through a limestone filter" },
                  { key: "B", text: "is heated in an evaporator to form syrup" },
                  { key: "C", text: "are crushed to produce raw cane juice" },
                  { key: "D", text: "are separated from syrup in a centrifuge" }
                ],
                items: [
                  { num: 1, prompt: "Step 3 — Crushing", answer: "C" },
                  { num: 2, prompt: "Step 4 — Purifying", answer: "A" },
                  { num: 3, prompt: "Step 5 — Evaporator", answer: "B" },
                  { num: 4, prompt: "Step 6 — Centrifuge", answer: "D" }
                ]
              },
              {
                id: "1.2",
                type: "mcq",
                title: "Chọn câu đúng thể Bị động cho bài Process",
                instruction: "Chọn phương án đúng ngữ pháp nhất.",
                items: [
                  {
                    num: 1,
                    prompt: "Câu nào mô tả đúng Bước 2 (Thu hoạch mía)?",
                    choices: [
                      { key: "A", text: "The mature canes harvest by machine or by hand." },
                      { key: "B", text: "The mature canes are harvested either by machine or by hand." },
                      { key: "C", text: "The mature canes were harvesting by machine or by hand." },
                      { key: "D", text: "The mature canes is harvested by machine or hand." }
                    ],
                    answer: "B"
                  }
                ]
              }
            ]
          }
        }
      },
      phrases: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Guided Draft: Linking Stages Smoothly",
            titleVi: "Luyện nối 2 bước liền nhau bằng câu phức (Once / After / Before)",
            nextLabel: "Tiếp: 3. Viết bài 150+ từ",
            visualKey: "t1-process-sugar",
            intro: "Thay vì viết 7 câu đơn ngắn ngủn ('First... Then... Then... Then...'), hãy gộp 2 bước bằng <strong>Once + S + is/are + V3</strong> hoặc <strong>before being + V3</strong> để đạt Band 6.5–7.0 Grammar!",
            exercises: [
              {
                id: "2.1",
                type: "fill",
                title: "Hoàn thành câu quy trình với đúng dạng bị động & từ nối",
                instruction: "Điền 1 từ chính xác vào chỗ trống.",
                items: [
                  { num: 1, before: "Overall, the linear process consists", after: "(of / in) seven main stages.", answer: "of" },
                  { num: 2, before: "The raw juice is", after: "(purified / purify) using a limestone filter.", answer: "purified" },
                  { num: 3, before: "Once the syrup is formed, it is", after: "(placed / place) into a centrifuge.", answer: "placed", acceptedAnswers: ["sent", "transferred", "spun"] },
                  { num: 4, before: "In the final stage, the crystals are dried and", after: "(cooled / cooling).", answer: "cooled" }
                ]
              },
              {
                id: "2.2",
                type: "reorder",
                title: "Sắp xếp câu phức nối Bước 4 và Bước 5",
                instruction: "Bấm các thẻ từ theo đúng thứ tự.",
                items: [
                  {
                    num: 1,
                    tiles: ["heated", "is", "it", "the", "Once", "purified,", "is", "juice"],
                    answer: "Once the juice is purified, it is heated"
                  }
                ]
              }
            ]
          }
        }
      },
      writing: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Full Task 1 Essay: Process Diagram (150+ words)",
            titleVi: "Viết bài hoàn chỉnh 150+ từ (Manufacturing Sugar from Sugar Cane)",
            nextLabel: "Bài tiếp: 10. Map (Before & After) →",
            visualKey: "t1-process-sugar",
            intro: "Viết bài mô tả hoàn chỉnh (150–200 từ) cho sơ đồ 7 bước sản xuất đường từ mía ở cột trái. Nhớ bao phủ ĐỦ cả 7 bước và dùng Hiện tại đơn Bị động.",
            outlineSteps: [
              { label: "Đoạn 1 — Introduction", en: "The diagram illustrates the stages involved in manufacturing sugar from sugar cane.", vi: "Paraphrase đề bài bằng 'stages involved in manufacturing...'." },
              { label: "Đoạn 2 — Overview", en: "Overall, this linear process consists of seven main steps, beginning with growing and harvesting sugar cane and ending with drying and cooling the finished sugar crystals.", vi: "Nêu tổng số bước (7), bước đầu (trồng/thu hoạch) và bước cuối (làm khô & làm nguội)." },
              { label: "Đoạn 3 — Body 1 (Bước 1–4)", en: "Step 1: grow 12–18 months → Step 2: harvested mechanically or manually → Step 3: crushed to extract juice → Step 4: purified through a limestone filter.", vi: "Tả liền mạch 4 bước đầu từ nông trại tới nước mía sạch." },
              { label: "Đoạn 4 — Body 2 (Bước 5–7)", en: "Step 5: heated in an evaporator to turn into thick syrup → Step 6: spun in a centrifuge to separate sugar crystals from syrup → Step 7: dried and cooled ready for consumption.", vi: "Tả 3 bước xử lý công nghiệp cuối cùng." }
            ],
            checklist: [
              "Đã nhắc đủ cả 7 bước theo đúng thứ tự từ 1 đến 7 chưa?",
              "Overview có nêu tổng số bước (7), điểm đầu và thành phẩm cuối?",
              "Có dùng đúng Hiện tại đơn Bị động (is/are + V3) xuyên suốt bài?",
              "Có đa dạng từ nối trình tự (First, Next, Once, Following this, Finally)?"
            ],
            modelParagraphs: [
              {
                tag: "Introduction",
                sentences: [
                  {
                    id: "m-t1-9-1",
                    en: "The diagram illustrates the seven-stage industrial process by which sugar is manufactured from sugar cane.",
                    vi: "Sơ đồ minh hoạ quy trình công nghiệp gồm bảy giai đoạn mà qua đó đường được sản xuất từ cây mía."
                  }
                ]
              },
              {
                tag: "Overview",
                sentences: [
                  {
                    id: "m-t1-9-2",
                    en: "Overall, this linear process begins with cultivating and harvesting sugar cane on farms and concludes with drying and cooling the final sugar crystals.",
                    vi: "Nhìn chung, quy trình tuyến tính này bắt đầu bằng việc trồng và thu hoạch mía ngoài nông trại và kết thúc bằng việc sấy khô và làm nguội tinh thể đường thành phẩm."
                  },
                  {
                    id: "m-t1-9-3",
                    en: "It involves a combination of agricultural work, mechanical processing and heat treatment.",
                    vi: "Quy trình kết hợp giữa công đoạn nông nghiệp, xử lý cơ học và xử lý nhiệt."
                  }
                ]
              },
              {
                tag: "Body 1",
                sentences: [
                  {
                    id: "m-t1-9-4",
                    en: "In the first stage, sugar canes are grown in fields for between 12 and 18 months until they reach maturity.",
                    vi: "Ở giai đoạn đầu tiên, cây mía được trồng ngoài đồng từ 12 đến 18 tháng cho đến khi trưởng thành."
                  },
                  {
                    id: "m-t1-9-5",
                    en: "Next, the fully grown canes are harvested using one of two methods: either mechanically by large farming machines or manually by workers.",
                    vi: "Tiếp theo, mía trưởng thành được thu hoạch theo một trong hai cách: bằng máy nông nghiệp lớn hoặc thủ công bằng sức người."
                  },
                  {
                    id: "m-t1-9-6",
                    en: "Once harvested, the stalks are fed into a crushing machine, where they are pressed to extract raw cane juice.",
                    vi: "Sau khi thu hoạch, thân mía được đưa vào máy ép, nơi chúng bị nghiền để chiết xuất nước mía thô."
                  },
                  {
                    id: "m-t1-9-7",
                    en: "Following this, the juice is purified by passing it through a limestone filter to remove impurities.",
                    vi: "Sau đó, nước mía được lọc sạch bằng cách cho chảy qua bộ lọc đá vôi để loại bỏ tạp chất."
                  }
                ]
              },
              {
                tag: "Body 2",
                sentences: [
                  {
                    id: "m-t1-9-8",
                    en: "In the fifth stage, the purified juice is heated inside an evaporator, causing excess water to boil off so that the liquid thickens into syrup.",
                    vi: "Ở giai đoạn thứ năm, nước mía sạch được đun nóng trong nồi cô đặc, làm bay hơi nước dư để chất lỏng sánh lại thành si-rô."
                  },
                  {
                    id: "m-t1-9-9",
                    en: "This syrup is then transferred into a centrifuge, which spins rapidly to separate the solid sugar crystals from the remaining liquid.",
                    vi: "Phần si-rô này sau đó được chuyển vào máy ly tâm, quay nhanh để tách các tinh thể đường rắn khỏi phần lỏng còn lại."
                  },
                  {
                    id: "m-t1-9-10",
                    en: "In the final step, the separated crystals are dried and cooled in large containers before being ready for packaging and use.",
                    vi: "Ở bước cuối cùng, các tinh thể đã tách được sấy khô và làm nguội trong thùng lớn trước khi sẵn sàng đóng gói và sử dụng."
                  }
                ]
              }
            ],
            exercises: [
              {
                id: "3.1",
                type: "writing",
                title: "Bài viết IELTS Task 1 hoàn chỉnh — Process Diagram",
                instruction: "Write at least 150 words describing the 7 stages of manufacturing sugar from sugar cane.",
                promptBox: "The diagram shows the manufacturing process for making sugar from sugar cane.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. (Write at least 150 words.)",
                minWords: 150,
                maxWords: 220,
                items: [{ num: 1, answer: "t1-essay-process-sugar" }]
              }
            ]
          }
        }
      }
    }
  },

  // ========================================================================
  // TRACK 2 · LESSON 10: MAP (ISLAND BEFORE & AFTER TOURIST FACILITIES)
  // ========================================================================
  {
    id: "wr-t1-10",
    stage: 2,
    track: "exam",
    trackLabel: "Chặng 2 · 7 Dạng Đề IELTS",
    number: "10",
    unitIndex: 10,
    titleEn: "Map: Island Development",
    titleVi: "Bản đồ thay đổi (Before & After)",
    description: "Làm chủ từ vựng phương hướng (to the north of, in the centre), giới từ vị trí và câu Bị động (was built / has been constructed)",
    writingTaskTitle: "Full Task 1 Essay: Map (Before & After)",
    writingTaskVi: "Viết bài hoàn chỉnh 150+ từ (Bản đồ hòn đảo)",
    visualKey: "t1-map-island",
    isFullTask1: true,
    sectionLabels: {
      vocabulary: { label: "Biểu đồ & Từ vựng", labelVi: "Phương hướng & Động từ thay đổi" },
      phrases: { label: "Luyện khung bài", labelVi: "Mô tả vị trí & Công trình mới" },
      writing: { label: "Viết bài 150+ từ", labelVi: "Viết hoàn chỉnh + Bài mẫu 6.5" }
    },
    sections: {
      vocabulary: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Describing Maps Clearly: Location + Action",
            titleVi: "Công thức viết Bản đồ cực dễ nhớ: Vị trí + Hành động thay đổi",
            nextLabel: "Tiếp: 2. Luyện khung bài",
            visualKey: "t1-map-island",
            intro: "Để mô tả bản đồ Trước &amp; Sau thật sắc nét, mỗi câu chỉ cần đủ 2 mảnh ghép: <strong>(1) Công trình gì + Động từ bị động thay đổi</strong> và <strong>(2) Vị trí theo la bàn (North / South / East / West / Centre)</strong>.",
            bullets: [
              "<strong>Thì động từ (Bản đồ Before &amp; After không ghi năm):</strong> Dùng <strong>Hiện tại hoàn thành Bị động (has been built / have been constructed)</strong> hoặc <strong>Quá khứ đơn Bị động (was built)</strong> thống nhất toàn bài.",
              "<strong>Động từ xây mới:</strong> <em>be built / be constructed / be erected / be added / be established</em>.",
              "<strong>Động từ giữ nguyên:</strong> <em>remain untouched / remain unchanged / be preserved</em>.",
              "<strong>Chia 2 Body cực logic:</strong> Body 1 tả khu trung tâm, phía Bắc, phía Nam &amp; đường xe chạy (Pier – Reception – Restaurant – Vehicle track); Body 2 tả 2 cụm nhà nghỉ, đường đi bộ, bãi biển bơi lội phía Tây &amp; phần phía Đông giữ nguyên."
            ],
            table: {
              headers: ["Vị trí trên bản đồ", "Cụm từ chuẩn Band 6.5", "Ví dụ trên đảo"],
              rows: [
                ["Ở chính giữa", "in the centre of the island", "A reception building has been built in the centre of the island."],
                ["Phía Bắc / Nam của ...", "to the north / south of ...", "A restaurant is located to the north of the reception."],
                ["Ở bờ biển phía Tây / Nam", "on the western / southern coast", "A pier has been constructed on the southern coast."],
                ["Nối A với B", "connecting A to B / linking A with B", "A vehicle track runs north–south, connecting the pier to the restaurant."]
              ]
            },
            words: [
              { word: "transform into", ipa: "/trænsˈfɔːm ˈɪntuː/", meaning: "biến đổi thành", exampleEn: "The undeveloped island has been transformed into a tourist resort.", exampleVi: "Hòn đảo hoang sơ đã được biến đổi thành một khu nghỉ dưỡng du lịch." },
              { word: "construct / erect", ipa: "/kənˈstrʌkt/ · /ɪˈrekt/", meaning: "xây dựng, dựng lên", exampleEn: "Fifteen accommodation huts have been constructed in two clusters.", exampleVi: "Mười lăm căn chòi lưu trú đã được xây dựng thành hai cụm." },
              { word: "remain untouched", ipa: "/rɪˈmeɪn ʌnˈtʌtʃt/", meaning: "vẫn giữ nguyên hoang sơ", exampleEn: "The far eastern end of the island remains completely untouched.", exampleVi: "Phần cực đông của hòn đảo vẫn hoàn toàn hoang sơ." },
              { word: "vehicle track / footpath", ipa: "/ˈviːəkl træk/ · /ˈfʊtpɑːθ/", meaning: "đường xe chạy / lối đi bộ", exampleEn: "Footpaths link the western huts to the beach and the reception.", exampleVi: "Các lối đi bộ nối cụm nhà nghỉ phía tây với bãi biển và khu lễ tân." },
              { word: "pier", ipa: "/pɪə(r)/", meaning: "cầu tàu, bến tàu", exampleEn: "A pier has been built on the southern coast for boats to dock.", exampleVi: "Một cầu tàu đã được xây ở bờ phía nam cho tàu thuyền cập bến." }
            ],
            exercises: [
              {
                id: "1.1",
                type: "matching",
                title: "Xác định đúng vị trí công trình trên bản đồ AFTER",
                instruction: "Quan sát bản đồ AFTER ở cột trái và nối từng công trình với vị trí chính xác.",
                options: [
                  { key: "A", text: "On the southern coast (for sailboats)" },
                  { key: "B", text: "In the centre of the island" },
                  { key: "C", text: "To the north of the reception" },
                  { key: "D", text: "On the far western coast (beside the beach)" }
                ],
                items: [
                  { num: 1, prompt: "Reception building", answer: "B" },
                  { num: 2, prompt: "Restaurant", answer: "C" },
                  { num: 3, prompt: "Pier", answer: "A" },
                  { num: 4, prompt: "Swimming zone", answer: "D" }
                ]
              },
              {
                id: "1.2",
                type: "tf",
                title: "Đúng hay Sai về những thay đổi trên hòn đảo?",
                instruction: "So sánh bản đồ BEFORE và AFTER.",
                items: [
                  { num: 1, prompt: "All palm trees on the island were cut down during construction.", answer: "False" },
                  { num: 2, prompt: "The vehicle track connects the pier, the reception and the restaurant.", answer: "True" },
                  { num: 3, prompt: "The accommodation huts are linked by footpaths rather than vehicle roads.", answer: "True" }
                ]
              }
            ]
          }
        }
      },
      phrases: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Guided Draft: Describing Locations & Connections",
            titleVi: "Luyện viết câu mô tả bản đồ chuẩn giới từ & bị động",
            nextLabel: "Tiếp: 3. Viết bài 150+ từ",
            visualKey: "t1-map-island",
            intro: "Chú ý sự khác biệt giới từ bản đồ: <strong>in the centre of</strong> (nằm bên trong trung tâm), <strong>on the southern coast</strong> (nằm dọc bờ biển), và <strong>to the north of</strong> (nằm về phía bắc của vật khác).",
            exercises: [
              {
                id: "2.1",
                type: "fill",
                title: "Điền giới từ và động từ bị động cho bài Map",
                instruction: "Điền 1 từ phù hợp vào chỗ trống.",
                items: [
                  { num: 1, before: "The island has been", after: "(transformed / transforming) into a tourist resort.", answer: "transformed" },
                  { num: 2, before: "A restaurant has been built", after: "(to / in) the north of the reception.", answer: "to" },
                  { num: 3, before: "A pier has been constructed", after: "(on / in) the southern coast.", answer: "on" },
                  { num: 4, before: "The eastern tip of the island", after: "(remains / remained) largely untouched.", answer: "remains", acceptedAnswers: ["remained"] }
                ]
              },
              {
                id: "2.2",
                type: "reorder",
                title: "Sắp xếp câu mô tả đường xe chạy",
                instruction: "Bấm các thẻ từ theo đúng thứ tự.",
                items: [
                  {
                    num: 1,
                    tiles: ["connects", "the", "track", "A", "pier", "vehicle", "the", "to", "reception"],
                    answer: "A vehicle track connects the pier to the reception",
                    acceptedAnswers: ["A vehicle track connects the reception to the pier"]
                  }
                ]
              }
            ]
          }
        }
      },
      writing: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Full Task 1 Essay: Map Before & After (150+ words)",
            titleVi: "Viết bài hoàn chỉnh 150+ từ (Island Tourist Facilities)",
            nextLabel: "Bài tiếp: 11. Mixed Charts →",
            visualKey: "t1-map-island",
            intro: "Viết bài mô tả hoàn chỉnh (150–210 từ) so sánh hòn đảo trước và sau khi xây dựng cơ sở hạ tầng du lịch. Nhớ chỉ rõ từng công trình mới, hệ thống đường nối và khu vực được giữ nguyên.",
            outlineSteps: [
              { label: "Đoạn 1 — Introduction", en: "The two maps compare the layout of a small island before and after it was developed to accommodate tourists.", vi: "Paraphrase lại đề bài một cách ngắn gọn." },
              { label: "Đoạn 2 — Overview", en: "Overall, the once empty island has been transformed into a resort with accommodation, dining and transport facilities, while the beach and natural trees in the far east have been preserved.", vi: "Nêu bức tranh tổng thể: biến thành khu nghỉ dưỡng + vẫn giữ thiên nhiên." },
              { label: "Đoạn 3 — Body 1 (Trục trung tâm: Pier – Reception – Restaurant)", en: "Before: ~250m long, bare land with a few trees and a western beach. After: Pier built on south coast for boats; Reception in centre; Restaurant to the north — all connected by a vehicle track.", vi: "Tả trục dịch vụ chính theo hướng Nam → Trung tâm → Bắc." },
              { label: "Đoạn 4 — Body 2 (Nhà nghỉ, Lối đi bộ, Bãi tắm & Phía Đông)", en: "Two circular clusters of huts (6 in west, 9 in centre-east) linked by footpaths to reception and western beach (now designated as swimming zone). Far east remains untouched.", vi: "Tả khu lưu trú, đường đi bộ, bãi tắm và phần giữ nguyên." }
            ],
            checklist: [
              "Đã mô tả ngắn gọn trạng thái BEFORE trước khi nêu các công trình mới ở AFTER?",
              "Đã nhắc đủ: Pier, Vehicle track, Reception, Restaurant, 2 cụm Accommodation, Footpaths, Swimming area và phần phía Đông giữ nguyên?",
              "Có dùng đa dạng từ chỉ phương hướng (north, south, west, east, centre)?",
              "Thống nhất thì động từ (Hiện tại hoàn thành Bị động hoặc Quá khứ đơn Bị động)?"
            ],
            modelParagraphs: [
              {
                tag: "Introduction",
                sentences: [
                  {
                    id: "m-t1-10-1",
                    en: "The two maps compare the layout of a small island before and after the construction of facilities for tourists.",
                    vi: "Hai bản đồ so sánh bố cục của một hòn đảo nhỏ trước và sau khi xây dựng các tiện ích phục vụ khách du lịch."
                  }
                ]
              },
              {
                tag: "Overview",
                sentences: [
                  {
                    id: "m-t1-10-2",
                    en: "Overall, the previously undeveloped island has been transformed into a tourist resort featuring accommodation, dining and boating facilities.",
                    vi: "Nhìn chung, hòn đảo trước đây chưa được phát triển đã được biến đổi thành một khu nghỉ dưỡng du lịch với các tiện ích lưu trú, ăn uống và bến thuyền."
                  },
                  {
                    id: "m-t1-10-3",
                    en: "Despite extensive construction across the western and central areas, the natural beach and the far eastern tip have been largely preserved.",
                    vi: "Mặc dù việc xây dựng diễn ra rộng khắp khu vực phía tây và trung tâm, bãi biển tự nhiên và phần cực đông vẫn được bảo tồn phần lớn."
                  }
                ]
              },
              {
                tag: "Body 1",
                sentences: [
                  {
                    id: "m-t1-10-4",
                    en: "Before development, the island measured roughly 250 metres in length and consisted mainly of open land with a few scattered palm trees and a small beach on the western coast.",
                    vi: "Trước khi phát triển, hòn đảo dài khoảng 250 mét và chủ yếu là đất trống với vài cây dừa rải rác cùng một bãi biển nhỏ ở bờ phía tây."
                  },
                  {
                    id: "m-t1-10-5",
                    en: "Following redevelopment, a central reception building has been erected in the middle of the island, with a restaurant positioned directly to its north.",
                    vi: "Sau khi cải tạo, một tòa nhà lễ tân trung tâm đã được dựng lên ở chính giữa đảo, với một nhà hàng nằm ngay phía bắc của nó."
                  },
                  {
                    id: "m-t1-10-6",
                    en: "To provide access for visitors arriving by boat, a pier has been constructed on the southern coast, and a vehicle track now runs straight from the pier through the reception to the restaurant.",
                    vi: "Để tạo lối vào cho du khách đến bằng thuyền, một cầu tàu đã được xây ở bờ nam, và một con đường xe chạy nay nối thẳng từ cầu tàu qua khu lễ tân tới nhà hàng."
                  }
                ]
              },
              {
                tag: "Body 2",
                sentences: [
                  {
                    id: "m-t1-10-7",
                    en: "Accommodation has been added in the form of fifteen huts arranged in two circular clusters: six to the west of the reception and nine to the east.",
                    vi: "Khu lưu trú được bổ sung dưới dạng mười lăm căn chòi xếp thành hai cụm tròn: sáu căn ở phía tây khu lễ tân và chín căn ở phía đông."
                  },
                  {
                    id: "m-t1-10-8",
                    en: "A network of footpaths links both residential clusters to the reception and leads westward to the beach, where a designated swimming zone has been established.",
                    vi: "Một mạng lưới lối đi bộ nối cả hai cụm nhà nghỉ tới khu lễ tân và dẫn về phía tây ra bãi biển, nơi một khu vực bơi lội riêng đã được thiết lập."
                  },
                  {
                    id: "m-t1-10-9",
                    en: "In contrast, the extreme eastern end of the island remains completely untouched, keeping its original trees.",
                    vi: "Ngược lại, phần cực đông của hòn đảo vẫn hoàn toàn nguyên vẹn, giữ lại những hàng cây ban đầu."
                  }
                ]
              }
            ],
            exercises: [
              {
                id: "3.1",
                type: "writing",
                title: "Bài viết IELTS Task 1 hoàn chỉnh — Map (Before & After)",
                instruction: "Write at least 150 words describing the changes made to the island.",
                promptBox: "The two maps below show a small island before and after the construction of some tourist facilities.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. (Write at least 150 words.)",
                minWords: 150,
                maxWords: 220,
                items: [{ num: 1, answer: "t1-essay-map-island" }]
              }
            ]
          }
        }
      }
    }
  },

  // ========================================================================
  // TRACK 2 · LESSON 11: MIXED CHARTS (PIE CHART + REGIONAL TABLE)
  // ========================================================================
  {
    id: "wr-t1-11",
    stage: 2,
    track: "exam",
    trackLabel: "Chặng 2 · 7 Dạng Đề IELTS",
    number: "11",
    unitIndex: 11,
    titleEn: "Mixed Charts: Land Degradation",
    titleVi: "Biểu đồ kết hợp (Pie Chart + Table)",
    description: "Bài tổng hợp đỉnh cao của lộ trình: cách chia siêu gọn 1 biểu đồ = 1 đoạn Body khi đề có 2 biểu đồ khác loại",
    writingTaskTitle: "Full Task 1 Essay: Mixed Charts",
    writingTaskVi: "Viết bài hoàn chỉnh 150+ từ (Biểu đồ kết hợp)",
    visualKey: "t1-mixed-land",
    isFullTask1: true,
    sectionLabels: {
      vocabulary: { label: "Biểu đồ & Từ vựng", labelVi: "Tách 2 biểu đồ cực gọn" },
      phrases: { label: "Luyện khung bài", labelVi: "Liên kết Pie Chart với Table" },
      writing: { label: "Viết bài 150+ từ", labelVi: "Viết hoàn chỉnh + Bài mẫu 6.5" }
    },
    sections: {
      vocabulary: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "The Easiest Rule for Mixed Charts: 1 Chart = 1 Body Paragraph",
            titleVi: "Quy tắc vàng cho Biểu đồ kết hợp: Mỗi biểu đồ = 1 đoạn Body!",
            nextLabel: "Tiếp: 2. Luyện khung bài",
            visualKey: "t1-mixed-land",
            intro: "Khi gặp đề có 2 biểu đồ khác loại (Pie Chart + Table), đừng hoảng sợ! Thực ra đây là dạng <strong>dễ chia đoạn nhất trong cả 7 dạng</strong>:",
            bullets: [
              "<strong>Introduction (1 câu kép):</strong> Dùng <strong>while</strong> để giới thiệu cả 2 biểu đồ trong 1 câu: <em>The pie chart illustrates [Chart 1], <strong>while</strong> the table compares [Chart 2].</em>",
              "<strong>Overview (2 câu):</strong> Câu 1 nêu nguyên nhân lớn nhất toàn cầu ở Pie Chart (<strong>over-grazing</strong>); Câu 2 nêu khu vực bị ảnh hưởng nặng nhất ở Table (<strong>Europe</strong>).",
              "<strong>Body 1 = Toàn bộ Pie Chart:</strong> Over-grazing đứng đầu (35%), theo sát là deforestation (30%) và over-cultivation (28%), các nguyên nhân khác chỉ chiếm 7%.",
              "<strong>Body 2 = Toàn bộ Table (3 khu vực):</strong> Europe chịu nặng nhất (23% tổng diện tích, chủ yếu do deforestation 9.8% &amp; over-cultivation 7.7%), Oceania đứng thứ hai (13%, gần như hoàn toàn do over-grazing 11.3% và 0% over-cultivation), North America thấp nhất (chỉ 5%, chủ yếu do over-cultivation 3.3%)."
            ],
            words: [
              { word: "land degradation", ipa: "/lænd ˌdeɡrəˈdeɪʃn/", meaning: "sự thoái hoá đất", exampleEn: "Over-grazing was the leading cause of worldwide land degradation.", exampleVi: "Chăn thả quá mức là nguyên nhân hàng đầu gây thoái hoá đất toàn cầu." },
              { word: "over-grazing", ipa: "/ˌəʊvəˈɡreɪzɪŋ/", meaning: "chăn thả gia súc quá mức", exampleEn: "Over-grazing accounted for 35% of global soil damage.", exampleVi: "Chăn thả quá mức chiếm 35% thiệt hại đất trên toàn cầu." },
              { word: "deforestation", ipa: "/ˌdiːˌfɒrɪˈsteɪʃn/", meaning: "nạn phá rừng", exampleEn: "Deforestation was the main driver of land loss in Europe.", exampleVi: "Nạn phá rừng là nguyên nhân chính gây mất đất ở châu Âu." },
              { word: "over-cultivation", ipa: "/ˌəʊvəˌkʌltɪˈveɪʃn/", meaning: "canh tác quá mức", exampleEn: "Over-cultivation had no impact at all in Oceania (0%).", exampleVi: "Canh tác quá mức hoàn toàn không gây tác động ở châu Đại Dương (0%)." },
              { word: "the primary cause / main driver", ipa: "/ðə ˈpraɪməri kɔːz/", meaning: "nguyên nhân chính / yếu tố chủ đạo", exampleEn: "Over-grazing was the primary cause of land degradation in Oceania.", exampleVi: "Chăn thả quá mức là nguyên nhân chính gây thoái hoá đất ở châu Đại Dương." }
            ],
            exercises: [
              {
                id: "1.1",
                type: "mcq",
                title: "Đọc hiểu nhanh cả 2 biểu đồ (Pie Chart + Table)",
                instruction: "Đối chiếu cả 2 biểu đồ ở cột trái để chọn đáp án chính xác.",
                items: [
                  {
                    num: 1,
                    prompt: "Trên toàn cầu (Pie Chart), nguyên nhân số 1 gây thoái hoá đất là gì?",
                    choices: [
                      { key: "A", text: "Deforestation (30%)" },
                      { key: "B", text: "Over-grazing (35%)" },
                      { key: "C", text: "Over-cultivation (28%)" },
                      { key: "D", text: "Other causes (7%)" }
                    ],
                    answer: "B"
                  },
                  {
                    num: 2,
                    prompt: "Ở bảng khu vực (Table), khu vực nào có tỷ lệ đất bị thoái hoá CAO NHẤT trong thập niên 1990?",
                    choices: [
                      { key: "A", text: "North America (5%)" },
                      { key: "B", text: "Oceania (13%)" },
                      { key: "C", text: "Europe (23%)" },
                      { key: "D", text: "All three regions were equal" }
                    ],
                    answer: "C"
                  },
                  {
                    num: 3,
                    prompt: "Điểm đặc biệt nhất của Oceania trong bảng là gì?",
                    choices: [
                      { key: "A", text: "Over-cultivation caused 0% of its land degradation, while over-grazing caused 11.3%." },
                      { key: "B", text: "Deforestation caused 23% of its land degradation." },
                      { key: "C", text: "It had the lowest total land degradation." },
                      { key: "D", text: "It had no over-grazing at all." }
                    ],
                    answer: "A"
                  }
                ]
              }
            ]
          }
        }
      },
      phrases: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Guided Draft: Connecting Both Charts Seamlessly",
            titleVi: "Luyện viết câu chuyển đoạn từ Biểu đồ 1 sang Biểu đồ 2",
            nextLabel: "Tiếp: 3. Viết bài 150+ từ",
            visualKey: "t1-mixed-land",
            intro: "Dùng cụm chuyển ý rõ ràng ở đầu Body 1 (<em>According to the pie chart, ...</em>) và Body 2 (<em>Turning to the regional data in the table, ...</em>) để bài viết đạt mạch lạc cao (CC Band 6.5–7.0).",
            exercises: [
              {
                id: "2.1",
                type: "fill",
                title: "Hoàn thành khung câu cho Mixed Charts",
                instruction: "Điền 1 từ chính xác vào chỗ trống.",
                items: [
                  { num: 1, before: "The pie chart shows global causes of land degradation,", after: "(while / because) the table compares three regions.", answer: "while", acceptedAnswers: ["whereas"] },
                  { num: 2, before: "Over-grazing was the", after: "(leading / lead) global cause at 35%.", answer: "leading", acceptedAnswers: ["main", "primary", "largest"] },
                  { num: 3, before: "Europe was the", after: "(most / more) severely affected region, with 23% of its land degraded.", answer: "most" },
                  { num: 4, before: "In Oceania, over-cultivation accounted for", after: "(zero / none) percent of land damage.", answer: "zero", acceptedAnswers: ["0"] }
                ]
              }
            ]
          }
        }
      },
      writing: {
        allExercisesInOneList: true,
        parts: {
          A: {
            code: "A",
            titleEn: "Full Task 1 Essay: Mixed Charts (150+ words)",
            titleVi: "Viết bài hoàn chỉnh 150+ từ (Global & Regional Land Degradation)",
            nextLabel: "Hoàn thành lộ trình Task 1 🎉",
            visualKey: "t1-mixed-land",
            intro: "Đây là bài tốt nghiệp của lộ trình IELTS Writing Task 1! Hãy viết một bài hoàn chỉnh (150–210 từ) kết hợp Pie Chart và Table theo đúng quy tắc 4 đoạn chuẩn Band 6.5.",
            outlineSteps: [
              { label: "Đoạn 1 — Introduction", en: "The pie chart illustrates the primary causes of agricultural land degradation worldwide, while the table shows how these factors affected three regions during the 1990s.", vi: "Giới thiệu cả 2 biểu đồ bằng 1 câu ghép với 'while'." },
              { label: "Đoạn 2 — Overview", en: "Overall, over-grazing was the main global cause of soil damage, followed closely by deforestation and over-cultivation. Regionally, Europe experienced the highest proportion of degraded land, whereas North America was the least affected.", vi: "Câu 1 tóm tắt Pie Chart; Câu 2 tóm tắt Table." },
              { label: "Đoạn 3 — Body 1 (Pie Chart)", en: "Over-grazing 35% (just over a third), deforestation 30%, over-cultivation 28% — together 93%, while other causes accounted for only 7%.", vi: "Mô tả gọn 4 phần của biểu đồ tròn." },
              { label: "Đoạn 4 — Body 2 (Table — 3 vùng)", en: "Europe: 23% total (deforestation 9.8%, over-cultivation 7.7%, over-grazing 5.5%). Oceania: 13% total (mostly over-grazing 11.3%, deforestation 1.7%, 0% over-cultivation). North America: 5% total (mainly over-cultivation 3.3%).", vi: "So sánh đầy đủ 3 vùng kèm nguyên nhân chủ đạo của từng vùng." }
            ],
            checklist: [
              "Introduction có giới thiệu đủ cả Pie Chart lẫn Table không?",
              "Overview có nêu ý chính của CẢ hai biểu đồ (không bỏ sót biểu đồ nào)?",
              "Body 1 tả trọn Pie Chart và Body 2 tả trọn Table có so sánh giữa 3 vùng?",
              "Đủ tối thiểu 150 từ, số liệu khớp 100% và dùng thống nhất thì Quá khứ đơn (1990s)?"
            ],
            modelParagraphs: [
              {
                tag: "Introduction",
                sentences: [
                  {
                    id: "m-t1-11-1",
                    en: "The pie chart illustrates the primary causes of agricultural land degradation globally, while the table compares the impact of these factors across three regions during the 1990s.",
                    vi: "Biểu đồ tròn minh hoạ các nguyên nhân chính gây thoái hoá đất nông nghiệp trên toàn cầu, trong khi bảng số liệu so sánh tác động của những yếu tố này tại ba khu vực trong thập niên 1990."
                  }
                ]
              },
              {
                tag: "Overview",
                sentences: [
                  {
                    id: "m-t1-11-2",
                    en: "Overall, over-grazing was the single biggest cause of land damage worldwide, closely followed by deforestation and over-cultivation.",
                    vi: "Nhìn chung, chăn thả quá mức là nguyên nhân đơn lẻ lớn nhất gây tổn hại đất trên toàn thế giới, theo sát là nạn phá rừng và canh tác quá mức."
                  },
                  {
                    id: "m-t1-11-3",
                    en: "At the regional level, Europe suffered the highest proportion of degraded land, whereas North America was by far the least affected.",
                    vi: "Ở cấp độ khu vực, châu Âu chịu tỷ lệ đất bị thoái hoá cao nhất, trong khi Bắc Mỹ là khu vực ít bị ảnh hưởng nhất."
                  }
                ]
              },
              {
                tag: "Body 1",
                sentences: [
                  {
                    id: "m-t1-11-4",
                    en: "According to the pie chart, three human activities were responsible for 93% of global land degradation.",
                    vi: "Theo biểu đồ tròn, ba hoạt động của con người chịu trách nhiệm cho 93% tình trạng thoái hoá đất toàn cầu."
                  },
                  {
                    id: "m-t1-11-5",
                    en: "Over-grazing accounted for the largest share at 35%, or just over a third of the total, followed by deforestation at 30% and over-cultivation at 28%.",
                    vi: "Chăn thả quá mức chiếm tỷ trọng lớn nhất ở mức 35%, tức hơn một phần ba tổng số, tiếp theo là nạn phá rừng với 30% và canh tác quá mức với 28%."
                  },
                  {
                    id: "m-t1-11-6",
                    en: "All other causes combined made up only a minor 7%.",
                    vi: "Tất cả các nguyên nhân khác cộng lại chỉ chiếm một phần nhỏ 7%."
                  }
                ]
              },
              {
                tag: "Body 2",
                sentences: [
                  {
                    id: "m-t1-11-7",
                    en: "Turning to the regional table, Europe recorded the highest total at 23% of its land degraded, driven mainly by deforestation (9.8%) and over-cultivation (7.7%), alongside 5.5% from over-grazing.",
                    vi: "Chuyển sang bảng khu vực, châu Âu ghi nhận tổng cao nhất với 23% diện tích đất bị thoái hoá, chủ yếu do phá rừng (9,8%) và canh tác quá mức (7,7%), bên cạnh 5,5% do chăn thả quá mức."
                  },
                  {
                    id: "m-t1-11-8",
                    en: "Oceania ranked second with 13% degraded, almost entirely due to over-grazing (11.3%), while deforestation accounted for 1.7% and over-cultivation had zero impact.",
                    vi: "Châu Đại Dương đứng thứ hai với 13% đất bị thoái hoá, gần như hoàn toàn do chăn thả quá mức (11,3%), trong khi phá rừng chiếm 1,7% và canh tác quá mức không gây tác động nào (0%)."
                  },
                  {
                    id: "m-t1-11-9",
                    en: "Finally, North America lost just 5% of its productive land, largely because of over-cultivation (3.3%), with over-grazing (1.5%) and deforestation (0.2%) playing much smaller roles.",
                    vi: "Cuối cùng, Bắc Mỹ chỉ mất 5% đất sản xuất, chủ yếu do canh tác quá mức (3,3%), còn chăn thả quá mức (1,5%) và phá rừng (0,2%) đóng vai trò nhỏ hơn nhiều."
                  }
                ]
              }
            ],
            exercises: [
              {
                id: "3.1",
                type: "writing",
                title: "Bài viết IELTS Task 1 hoàn chỉnh — Mixed Charts",
                instruction: "Write at least 150 words summarising both the pie chart and the regional table.",
                promptBox: "The pie chart shows the main reasons why agricultural land becomes less productive. The table shows how these causes affected three regions of the world during the 1990s.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. (Write at least 150 words.)",
                minWords: 150,
                maxWords: 220,
                items: [{ num: 1, answer: "t1-essay-mixed-land" }]
              }
            ]
          }
        }
      }
    }
  }
];
