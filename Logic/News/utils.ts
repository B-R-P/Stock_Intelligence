export async function* zipAsyncGenerators<T>(
    generators: AsyncGenerator<T, any, unknown>[]
): AsyncGenerator<T[], void, unknown> {
    const iterators = generators.map(gen => gen[Symbol.asyncIterator]());
    try {
        while (true) {
            const results: IteratorResult<T, any>[] = await Promise.all(iterators.map(iterator => iterator.next()));
            if (results.some(({ done }) => done)) return;
            yield results.map(({ value }) => value) as T[];
        }
    } finally {
        await Promise.all(iterators.map(iterator => iterator.return?.(undefined)));
    }
}