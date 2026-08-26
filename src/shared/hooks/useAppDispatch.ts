import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../app/store';

/**
 * Typed useDispatch hook. Use this instead of plain useDispatch throughout the app.
 */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
