import { Observable, OperatorFunction, catchError, map, of, startWith } from 'rxjs';

export enum DataStateEnum {
  LOADING,
  LOADED,
  ERROR,
}

export interface AppDataState<T> {
  dataState: DataStateEnum;
  data?: T;
  errorMessage?: string;
}

/**
 * Opérateur réutilisable : transforme un Observable<T> en Observable<AppDataState<T>>
 * (LOADING au départ, puis LOADED avec les données, ou ERROR avec le message).
 * Évite de répéter map / startWith / catchError dans chaque méthode comme dans le TP.
 */
export function withDataState<T>(): OperatorFunction<T, AppDataState<T>> {
  return (source: Observable<T>) =>
    source.pipe(
      map((data): AppDataState<T> => ({ dataState: DataStateEnum.LOADED, data })),
      startWith<AppDataState<T>>({ dataState: DataStateEnum.LOADING }),
      catchError(err => of<AppDataState<T>>({
        dataState: DataStateEnum.ERROR,
        errorMessage: err?.status === 0
          ? 'Impossible de joindre le serveur. json-server est-il lancé (npm start) ?'
          : err?.message ?? 'Erreur inconnue',
      }))
    );
}
