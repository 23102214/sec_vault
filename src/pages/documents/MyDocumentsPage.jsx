import React from 'react';
import { AllDocumentsPage } from './AllDocumentsPage';

export function MyDocumentsPage() {
  return <AllDocumentsPage scope="my" />;
}

export function SharedDocumentsPage() {
  return <AllDocumentsPage scope="shared" />;
}
