import React from 'react';
import { useParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch.js';
import { restaurantAPI } from '../../api/restaurant.api.js';
import { RestaurantDetail } from '../../components/restaurant/RestaurantDetail.jsx';
import { Container, Section } from '../../components/ui/Container.jsx';
import { Card, CardContent } from '../../components/ui/Card.jsx';
import { LoadingSpinner } from '../../components/common/LoadingSpinner.jsx';
import { AlertCircle } from 'lucide-react';

export default function RestaurantDetailPage() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(() => restaurantAPI.getDetail(id), [id]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a] py-8">
        <Container>
          <div className="flex flex-col items-center justify-center py-12">
            <LoadingSpinner />
            <p className="mt-4 text-sm text-[#6b6b6b]">Memuat detail restoran...</p>
          </div>
        </Container>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a] py-8">
        <Container>
          <Card className="border-[#2a2a2a] bg-[#1a1a1a]">
            <CardContent className="flex items-center gap-3 p-4 text-[#a1a1a1]">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <p>{error}</p>
            </CardContent>
          </Card>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a] py-6 sm:py-8">
      <Section className="py-0 sm:py-0">
        <Container>
          <RestaurantDetail restaurant={data?.data} />
        </Container>
      </Section>
    </div>
  );
}
