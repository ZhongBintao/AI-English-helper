// Mock 数据
export const difficultyColors = {
  '高中': '#4CAF50',
  '四级': '#2196F3',
  '六级': '#FF9800',
  '考研': '#9C27B0',
  '雅思': '#E91E63',
  '托福': '#F44336',
};

export const articles = [
  {
    id: 1,
    title: 'The Impact of Climate Change on Marine Ecosystems',
    subtitle: '气候变化对海洋生态系统的影响',
    wordCount: 350,
    tags: ['四级', '环境', '科学'],
    difficulty: '四级',
    content: `Climate change is one of the most pressing issues facing our planet today. The rising global temperatures have significant effects on marine ecosystems. Scientists have observed that ocean temperatures are increasing at an alarming rate, which affects marine life in various ways.

Many species of fish are migrating to cooler waters, disrupting the balance of local ecosystems. Coral reefs, which are home to thousands of marine species, are experiencing widespread bleaching due to warmer waters. This phenomenon occurs when corals expel the algae living in their tissues, causing them to turn completely white.

Furthermore, the melting of polar ice caps contributes to rising sea levels, threatening coastal communities worldwide. Marine biologists emphasize the importance of immediate action to reduce carbon emissions and protect our oceans for future generations.`,
    audioUrl: '/mock-audio.mp3',
    highlightedWords: ['pressing', 'significant', 'alarming', 'disrupting', 'phenomenon', 'expel', 'emphasize'],
  },
  {
    id: 2,
    title: 'Artificial Intelligence in Modern Healthcare',
    subtitle: '人工智能在现代医疗保健中的应用',
    wordCount: 420,
    tags: ['六级', '科技', '医疗'],
    difficulty: '六级',
    content: `Artificial intelligence is revolutionizing the healthcare industry at an unprecedented pace. Machine learning algorithms are now capable of analyzing medical images with remarkable accuracy, often surpassing human performance in detecting certain conditions.

One significant application of AI in healthcare is in diagnostic imaging. Deep learning models can identify patterns in X-rays, MRIs, and CT scans that might be invisible to the human eye. This technology assists doctors in making more accurate diagnoses and developing personalized treatment plans.

Moreover, AI-powered systems are being utilized to predict patient outcomes and optimize hospital operations. These systems can analyze vast amounts of patient data to identify risk factors and suggest preventive measures. As technology continues to advance, the integration of AI in healthcare promises to improve patient care and reduce costs significantly.`,
    audioUrl: '/mock-audio.mp3',
    highlightedWords: ['revolutionizing', 'unprecedented', 'surpassing', 'personalized', 'utilized', 'vast', 'integration'],
  },
  {
    id: 3,
    title: 'The Psychology of Decision Making',
    subtitle: '决策心理学',
    wordCount: 380,
    tags: ['考研', '心理学'],
    difficulty: '考研',
    content: `Human decision-making is a complex cognitive process influenced by numerous factors. Psychologists have long studied how people make choices and what biases affect their judgment.

One well-known phenomenon is confirmation bias, where individuals tend to seek information that confirms their existing beliefs while ignoring contradictory evidence. Another common bias is the availability heuristic, which leads people to overestimate the likelihood of events based on how easily examples come to mind.

Understanding these psychological mechanisms can help us make better decisions in our personal and professional lives. By being aware of our cognitive biases, we can take steps to mitigate their effects and approach decisions more rationally.`,
    audioUrl: '/mock-audio.mp3',
    highlightedWords: ['cognitive', 'phenomenon', 'contradictory', 'heuristic', 'mechanisms', 'mitigate', 'rationally'],
  },
  {
    id: 4,
    title: 'Sustainable Urban Development',
    subtitle: '可持续城市发展',
    wordCount: 400,
    tags: ['雅思', '城市规划', '环境'],
    difficulty: '雅思',
    content: `As cities continue to expand rapidly, sustainable urban development has become increasingly crucial. Urban planners are exploring innovative solutions to create environmentally friendly cities that can accommodate growing populations.

Green infrastructure, such as parks and green roofs, plays a vital role in improving air quality and reducing urban heat islands. Additionally, cities are investing in public transportation systems to decrease reliance on private vehicles and reduce carbon emissions.

The concept of smart cities integrates technology with urban planning to enhance efficiency and quality of life. By implementing these sustainable practices, cities can ensure a better future for their residents while minimizing environmental impact.`,
    audioUrl: '/mock-audio.mp3',
    highlightedWords: ['sustainable', 'crucial', 'innovative', 'infrastructure', 'integrates', 'implementing', 'minimizing'],
  },
  {
    id: 5,
    title: 'The Evolution of Digital Communication',
    subtitle: '数字通信的演变',
    wordCount: 365,
    tags: ['托福', '科技', '社会'],
    difficulty: '托福',
    content: `Digital communication has fundamentally transformed how we interact with one another. From the early days of email to modern social media platforms, technology has continually reshaped our communication landscape.

The advent of smartphones has made instant communication possible anytime, anywhere. Video conferencing tools have revolutionized remote work, enabling teams to collaborate effectively across geographical boundaries. However, this convenience comes with challenges, including concerns about privacy and the quality of interpersonal relationships.

Researchers are studying the long-term effects of digital communication on social behavior and mental health. As we navigate this digital age, finding a balance between online and offline interactions remains essential.`,
    audioUrl: '/mock-audio.mp3',
    highlightedWords: ['fundamentally', 'continually', 'advent', 'revolutionized', 'geographical', 'navigate', 'essential'],
  },
  {
    id: 6,
    title: 'The Importance of Sleep',
    subtitle: '睡眠的重要性',
    wordCount: 330,
    tags: ['高中', '健康'],
    difficulty: '高中',
    content: `Sleep is essential for our physical and mental well-being. During sleep, our bodies repair tissues, consolidate memories, and restore energy for the next day.

Research shows that adults need seven to nine hours of sleep per night for optimal health. Lack of sleep can lead to various problems, including decreased concentration, weakened immune system, and increased risk of chronic diseases.

Good sleep hygiene practices, such as maintaining a regular sleep schedule and creating a comfortable sleeping environment, can significantly improve sleep quality. Understanding the importance of sleep helps us prioritize rest in our busy lives.`,
    audioUrl: '/mock-audio.mp3',
    highlightedWords: ['essential', 'consolidate', 'optimal', 'chronic', 'hygiene', 'significantly', 'prioritize'],
  },
];

export const wordDefinitions: Record<string, any> = {
  'climate': {
    phonetic: '/ˈklaɪmət/',
    definition: 'n. 气候；风气；思潮',
    englishDefinition: 'the weather conditions prevailing in an area in general or over a long period',
    collocations: ['climate change 气候变化', 'political climate 政治气候'],
    examples: ['The climate in this region is very mild.', 'There is a climate of fear in the country.'],
    audioUrl: '/mock-word-audio.mp3',
  },
  'pressing': {
    phonetic: '/ˈpresɪŋ/',
    definition: 'adj. 紧迫的；迫切的',
    englishDefinition: 'urgent; requiring quick or immediate action',
    collocations: ['pressing issue 紧迫问题', 'pressing need 迫切需要'],
    examples: ['This is a pressing matter that needs attention.', 'We have more pressing concerns right now.'],
    audioUrl: '/mock-word-audio.mp3',
  },
  'significant': {
    phonetic: '/sɪɡˈnɪfɪkənt/',
    definition: 'adj. 重要的；显著的；有意义的',
    englishDefinition: 'sufficiently great or important to be worthy of attention',
    collocations: ['significant impact 重大影响', 'significant difference 显著差异'],
    examples: ['There has been a significant increase in sales.', 'This is a significant achievement.'],
    audioUrl: '/mock-word-audio.mp3',
  },
  'alarming': {
    phonetic: '/əˈlɑːrmɪŋ/',
    definition: 'adj. 令人担忧的；令人惊恐的',
    englishDefinition: 'worrying or disturbing',
    collocations: ['alarming rate 惊人的速度', 'alarming trend 令人担忧的趋势'],
    examples: ['The statistics are quite alarming.', 'Crime has increased at an alarming rate.'],
    audioUrl: '/mock-word-audio.mp3',
  },
  'revolutionizing': {
    phonetic: '/ˌrevəˈluːʃənaɪzɪŋ/',
    definition: 'v. 彻底改革；使革命化',
    englishDefinition: 'change (something) radically or fundamentally',
    collocations: ['revolutionizing industry 革新产业', 'revolutionizing technology 革命性技术'],
    examples: ['AI is revolutionizing healthcare.', 'This technology is revolutionizing communication.'],
    audioUrl: '/mock-word-audio.mp3',
  },
  'unprecedented': {
    phonetic: '/ʌnˈpresɪdentɪd/',
    definition: 'adj. 前所未有的；空前的',
    englishDefinition: 'never done or known before',
    collocations: ['unprecedented scale 空前规模', 'unprecedented success 空前的成功'],
    examples: ['The crisis is unprecedented in recent history.', 'We are facing unprecedented challenges.'],
    audioUrl: '/mock-word-audio.mp3',
  },
  'cognitive': {
    phonetic: '/ˈkɑːɡnətɪv/',
    definition: 'adj. 认知的；认识的',
    englishDefinition: 'related to the mental process of understanding',
    collocations: ['cognitive ability 认知能力', 'cognitive development 认知发展'],
    examples: ['Children develop cognitive skills through play.', 'This requires high cognitive function.'],
    audioUrl: '/mock-word-audio.mp3',
  },
};

export const sentenceAnalysis: Record<string, string> = {
  'Climate change is one of the most pressing issues facing our planet today.':
    '【主系表结构】Climate change（主语）+ is（系动词）+ one of the most pressing issues（表语，最高级修饰）。facing our planet today 是现在分词短语作后置定语，修饰 issues。',

  'Scientists have observed that ocean temperatures are increasing at an alarming rate, which affects marine life in various ways.':
    '【主谓宾结构 + 宾语从句 + 非限定性定语从句】Scientists（主语）+ have observed（谓语，现在完成时）+ that从句（宾语从句）。which引导非限定性定语从句，指代前面整句话的内容。at an alarming rate 作方式状语。',

  'Artificial intelligence is revolutionizing the healthcare industry at an unprecedented pace.':
    '【主谓宾结构】Artificial intelligence（主语）+ is revolutionizing（谓语，现在进行时）+ the healthcare industry（宾语）。at an unprecedented pace 作方式状语，表示"以前所未有的速度"。',

  'Machine learning algorithms are now capable of analyzing medical images with remarkable accuracy, often surpassing human performance in detecting certain conditions.':
    '【主系表结构】Machine learning algorithms（主语）+ are capable of（系动词+形容词短语）+ analyzing...（动名词短语）。surpassing 是现在分词作结果状语，with remarkable accuracy 表示"以极高的准确度"。',

  'Human decision-making is a complex cognitive process influenced by numerous factors.':
    '【主系表结构】Human decision-making（主语）+ is（系动词）+ a complex cognitive process（表语）。influenced by numerous factors 是过去分词短语作后置定语，修饰 process，表示被动关系。',

  'By being aware of our cognitive biases, we can take steps to mitigate their effects and approach decisions more rationally.':
    '【条件状语 + 主谓宾结构】By being aware of...（方式状语，介词短语）引导条件，we（主语）+ can take（情态动词+动词）+ steps（宾语）。to mitigate 和 approach 是不定式作目的状语。',
};
