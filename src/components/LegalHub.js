'use client';

import Link from 'next/link';
import { Box, Container, Paper, Typography } from '@mui/material';
import { useLocale } from '@/i18n/LocaleProvider';

export default function LegalHub({ cards }) {
  const { locale } = useLocale();

  return (
    <Box sx={{ bgcolor: 'background.paper', pb: { xs: 8, md: 10 } }}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #16348a 0%, #0d2b52 100%)',
          color: 'white',
          pt: { xs: 2.5, md: 3 },
          pb: { xs: 3, md: 3.5 },
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h1" sx={{ fontSize: { xs: '2rem', md: '2.6rem' }, color: 'white', mb: 2 }}>
            {locale === 'kg' ? 'Тиркеменин документтери' : 'Документы приложения'}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.88)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 640 }}>
            {locale === 'kg'
              ? 'ЭрайФарм мобилдик тиркемесинин документтери. Алар каттоосуз ачык: тиркемеге кирүүдөн мурун окуса болот.'
              : 'Документы мобильного приложения ЭрайФарм. Они открыты без регистрации: с ними можно ознакомиться до входа в приложение.'}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: { xs: -1.5, md: -2 } }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {cards.map((card) => (
            <Paper
              key={card.slug}
              component={Link}
              href={card.href}
              elevation={0}
              sx={{
                p: { xs: 2.5, md: 3 },
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'grey.200',
                bgcolor: 'background.default',
                textDecoration: 'none',
                color: 'inherit',
                transition: 'border-color 0.2s ease, transform 0.2s ease',
                '&:hover': {
                  borderColor: 'primary.main',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <Typography variant="h2" sx={{ fontSize: '1.2rem', mb: 0.75, color: 'primary.main' }}>
                {card.nav[locale] || card.nav.ru}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                {card.description[locale] || card.description.ru}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
