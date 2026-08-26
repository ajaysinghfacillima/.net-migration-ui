import { useSelector } from 'react-redux';
import type { RootState } from '../../app/store';

/**
 * Typed useSelector hook. Use this instead of plain useSelector throughout the app.
 */
export const useAppSelector = useSelector.withTypes<RootState>();
