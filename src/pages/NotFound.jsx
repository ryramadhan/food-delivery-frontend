import React from 'react';
import { Link } from 'react-router-dom';
import { Frown, Home } from 'lucide-react';
import { Container, Section } from '../components/ui/Container.jsx';
import { Card, CardContent } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';

export const NotFound = () => (
  <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a]">
    <Section className="py-16">
      <Container>
        <Card className="py-16 text-center">
          <CardContent>
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#1a1a1a]">
              <Frown className="h-10 w-10 text-[#6b6b6b]" />
            </div>
            <h1 className="text-4xl font-bold text-white">404</h1>
            <p className="mt-2 text-lg text-[#a1a1a1]">Halaman tidak ditemukan</p>
            <p className="mt-1 text-sm text-[#6b6b6b]">
              Maaf, halaman yang kamu cari tidak tersedia.
            </p>
            <Link to="/" className="mt-6 inline-block">
              <Button className="gap-2">
                <Home className="h-4 w-4" />
                Kembali ke Beranda
              </Button>
            </Link>
          </CardContent>
        </Card>
      </Container>
    </Section>
  </div>
);
