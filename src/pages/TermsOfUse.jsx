import React from 'react';
import LegalPage from '@/components/shared/LegalPage';
import { useLanguage } from '@/lib/LanguageContext';

const sections = {
  en: [
    {
      h: 'Acceptance of Terms',
      p: [
        'By accessing or using simplex-cap.com (the "Site"), you agree to be bound by these Terms of Use. If you do not agree, please do not use this Site.',
      ],
    },
    {
      h: 'Informational Purposes Only',
      p: [
        'Content on this Site, including descriptions of Simplex Capital\'s strategy, portfolio, and fund structure, is provided for general informational purposes only and does not constitute an offer to sell, or a solicitation of an offer to buy, any securities or investment product in any jurisdiction. Any offer or solicitation will be made only through definitive fund documentation to qualified investors.',
      ],
    },
    {
      h: 'No Investment Advice',
      p: [
        'Nothing on this Site should be construed as investment, legal, or tax advice. Prospective investors should consult their own advisors before making any investment decision.',
      ],
    },
    {
      h: 'Intellectual Property',
      p: [
        'All content on this Site, including text, graphics, logos, and images, is the property of Simplex Capital or its licensors and may not be reproduced or distributed without prior written consent.',
      ],
    },
    {
      h: 'No Warranty',
      p: [
        'This Site and its content are provided "as is" without warranties of any kind. Simplex Capital does not guarantee the accuracy, completeness, or timeliness of the information presented.',
      ],
    },
    {
      h: 'Limitation of Liability',
      p: [
        'To the fullest extent permitted by law, Simplex Capital shall not be liable for any damages arising from your use of, or inability to use, this Site.',
      ],
    },
    {
      h: 'Third-Party Links',
      p: [
        'This Site may contain links to third-party websites. We are not responsible for the content or privacy practices of those sites.',
      ],
    },
    {
      h: 'Changes to These Terms',
      p: [
        'We may revise these Terms of Use at any time. Continued use of the Site after changes are posted constitutes acceptance of the revised terms.',
      ],
    },
    {
      h: 'Contact Us',
      p: [
        'If you have questions about these Terms of Use, please contact us at ir@simplex-cap.com.',
      ],
    },
  ],
  ru: [
    {
      h: 'Принятие условий',
      p: [
        'Используя сайт simplex-cap.com («Сайт»), вы соглашаетесь соблюдать настоящие условия использования. Если вы не согласны, пожалуйста, не используйте Сайт.',
      ],
    },
    {
      h: 'Только информационные цели',
      p: [
        'Содержание Сайта, включая описание стратегии, портфеля и структуры фонда Simplex Capital, предоставляется исключительно в информационных целях и не является офертой на продажу или предложением о покупке каких-либо ценных бумаг или инвестиционных продуктов в какой-либо юрисдикции. Любое предложение или оферта будут сделаны только через официальную документацию фонда квалифицированным инвесторам.',
      ],
    },
    {
      h: 'Не является инвестиционной консультацией',
      p: [
        'Ничто на Сайте не должно рассматриваться как инвестиционная, юридическая или налоговая консультация. Потенциальным инвесторам следует проконсультироваться со своими советниками перед принятием любого инвестиционного решения.',
      ],
    },
    {
      h: 'Интеллектуальная собственность',
      p: [
        'Всё содержимое Сайта, включая тексты, графику, логотипы и изображения, является собственностью Simplex Capital или её лицензиаров и не может воспроизводиться или распространяться без предварительного письменного согласия.',
      ],
    },
    {
      h: 'Отсутствие гарантий',
      p: [
        'Сайт и его содержимое предоставляются «как есть» без каких-либо гарантий. Simplex Capital не гарантирует точность, полноту или актуальность представленной информации.',
      ],
    },
    {
      h: 'Ограничение ответственности',
      p: [
        'В максимальной степени, разрешённой законом, Simplex Capital не несёт ответственности за любые убытки, возникшие в связи с использованием или невозможностью использования Сайта.',
      ],
    },
    {
      h: 'Ссылки на сторонние сайты',
      p: [
        'Сайт может содержать ссылки на сторонние сайты. Мы не несём ответственности за содержание или практики конфиденциальности этих сайтов.',
      ],
    },
    {
      h: 'Изменения условий',
      p: [
        'Мы можем в любое время пересматривать настоящие условия использования. Продолжение использования Сайта после публикации изменений означает согласие с обновлёнными условиями.',
      ],
    },
    {
      h: 'Связь с нами',
      p: [
        'По вопросам, связанным с настоящими условиями использования, обращайтесь на ir@simplex-cap.com.',
      ],
    },
  ],
};

export default function TermsOfUse() {
  const { lang } = useLanguage();
  return (
    <LegalPage
      title={lang === 'ru' ? 'Условия использования' : 'Terms of Use'}
      updated={lang === 'ru' ? 'Обновлено: 2 июля 2026 г.' : 'Last updated: July 2, 2026'}
      sections={lang === 'ru' ? sections.ru : sections.en}
    />
  );
}
