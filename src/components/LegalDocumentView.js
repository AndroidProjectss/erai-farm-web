'use client';

import Link from 'next/link';
import {
  Box,
  Container,
  Link as MuiLink,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useLocale } from '@/i18n/LocaleProvider';
import { legalNav } from '@/content/legalNav';

const LINK_RE = /(https?:\/\/[^\s)]+|eraipharm\.corp@erai\.kg)/g;

function RichText({ text }) {
  const parts = String(text).split(LINK_RE);

  return parts.map((part, index) => {
    if (!part) return null;

    if (part.startsWith('http')) {
      const internal = part.startsWith('https://www.erai.kg')
        ? part.replace('https://www.erai.kg', '') || '/'
        : null;

      if (internal) {
        return (
          <MuiLink key={index} component={Link} href={internal} sx={{ fontWeight: 600 }}>
            {part}
          </MuiLink>
        );
      }

      return (
        <MuiLink key={index} href={part} target="_blank" rel="noopener noreferrer" sx={{ fontWeight: 600 }}>
          {part}
        </MuiLink>
      );
    }

    if (part.includes('@')) {
      return (
        <MuiLink key={index} href={`mailto:${part}`} sx={{ fontWeight: 600 }}>
          {part}
        </MuiLink>
      );
    }

    return <span key={index}>{part}</span>;
  });
}

function ItemList({ items, ordered }) {
  return (
    <Box
      component={ordered ? 'ol' : 'ul'}
      sx={{
        m: 0,
        mb: 2.5,
        pl: 3,
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
        '& li': { pl: 0.5 },
      }}
    >
      {items.map((item) => (
        <Typography key={item} component="li" variant="body1" sx={{ lineHeight: 1.75 }}>
          <RichText text={item.replace(/^- /, '')} />
        </Typography>
      ))}
    </Box>
  );
}

export default function LegalDocumentView({ doc }) {
  const { locale } = useLocale();
  const blocks = doc.localized ? doc.blocks[locale] || doc.blocks.ru : doc.blocks;

  return (
    <Box sx={{ bgcolor: 'background.paper', pb: { xs: 8, md: 10 } }}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #16348a 0%, #0d2b52 100%)',
          color: 'white',
          pt: { xs: 2.5, md: 3 },
          pb: { xs: 2.5, md: 3 },
        }}
      >
        <Container maxWidth="lg">
          <MuiLink
            component={Link}
            href="/legal"
            sx={{
              color: 'rgba(255,255,255,0.85)',
              fontWeight: 600,
              display: 'inline-block',
              mb: 2,
              '&:hover': { color: 'white' },
            }}
          >
            {locale === 'kg' ? '← Бардык документтер' : '← Все документы'}
          </MuiLink>
          <Typography variant="h1" sx={{ fontSize: { xs: '1.85rem', md: '2.4rem' }, color: 'white' }}>
            {doc.nav[locale] || doc.nav.ru}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: { xs: -1.5, md: -2 } }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 4 },
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'grey.200',
            bgcolor: 'background.default',
          }}
        >
          <Box component="article">
            {blocks.map((block, index) => {
              if (block.type === 'title') {
                return (
                  <Typography
                    key={index}
                    variant="h2"
                    sx={{ fontSize: { xs: '1.35rem', md: '1.6rem' }, mb: 1, color: 'primary.main' }}
                  >
                    {block.text}
                  </Typography>
                );
              }

              if (block.type === 'subtitle') {
                return (
                  <Typography key={index} variant="body1" sx={{ mb: 3, color: 'text.secondary', fontWeight: 600 }}>
                    {block.text}
                  </Typography>
                );
              }

              if (block.type === 'h2') {
                return (
                  <Typography
                    key={index}
                    variant="h3"
                    sx={{ mt: 4, mb: 1.5, fontSize: { xs: '1.15rem', md: '1.3rem' }, color: 'primary.dark' }}
                  >
                    {block.text}
                  </Typography>
                );
              }

              if (block.type === 'h3') {
                return (
                  <Typography key={index} variant="h4" sx={{ mt: 3, mb: 1.25, fontSize: '1.05rem' }}>
                    {block.text}
                  </Typography>
                );
              }

              if (block.type === 'ul' || block.type === 'ol') {
                return <ItemList key={index} items={block.items} ordered={block.type === 'ol'} />;
              }

              if (block.type === 'table') {
                return (
                  <TableContainer key={index} component={Paper} variant="outlined" sx={{ my: 2 }}>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          {block.headers.map((header) => (
                            <TableCell key={header} sx={{ fontWeight: 700, bgcolor: 'grey.100' }}>
                              {header}
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {block.rows.map((row) => (
                          <TableRow key={row[0]}>
                            {row.map((cell, cellIndex) => (
                              <TableCell key={`${row[0]}-${cellIndex}`}>{cell}</TableCell>
                            ))}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                );
              }

              return (
                <Typography key={index} variant="body1" sx={{ mb: 1.75, lineHeight: 1.75 }}>
                  <RichText text={block.text} />
                </Typography>
              );
            })}
          </Box>
        </Paper>

        <RelatedDocuments currentSlug={doc.slug} />
      </Container>
    </Box>
  );
}

function RelatedDocuments({ currentSlug }) {
  const { locale } = useLocale();
  const items = legalNav.filter((item) => item.slug !== currentSlug);

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h3" sx={{ fontSize: '1.15rem', mb: 1.5 }}>
        {locale === 'kg' ? 'Башка документтер' : 'Другие документы'}
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {items.map((item) => (
          <MuiLink key={item.slug} component={Link} href={item.href} sx={{ fontWeight: 600, width: 'fit-content' }}>
            {locale === 'kg' ? item.kg : item.ru}
          </MuiLink>
        ))}
      </Box>
    </Box>
  );
}
