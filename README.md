# Regolith Filter Sample

かいむるによる、レゴリスのフィルターのサンプルです。

## レゴリスとは

[Regolith](https://regolith-docs.readthedocs.io/en/latest/introduction/introduction/)とはアドオンのコンパイラーです。<br/>
フィルター(≒コンパイラー)を使ってアドオンに新しい記法を追加したりできます。<br/>
JavaScript,Deno,Python,Java,Nim,Shell,.NETなど、様々な言語でフィルターを書いて、Regolithに実行させることができます。<br/>
レゴリスを使ったプロジェクトのサンプルを探している場合は[こっち](https://github.com/Kaim-Ru/regolith-addon)を見てください。

## 使い方

1. このリポジトリをクローンする

```bash
git clone https://github.com/KaimRu/regolith-filters-sample.git
```

2. .gitファイルを削除して、リポジトリを初期化してコミットする
3. 新しいフィルターを作るには、フィルターのフォルダをコピーしてファイル名をフィルター名に変更後、セットアップを行ってください。

## オンラインフィルター

フィルターはgithub経由でオンラインに公開できます。<br/>
このリポジトリの、js-regolith-filterをインストールする場合は

```bash
regolith install github.com/KaimRu/regolith-filters-sample/js-regolith-filter
```

でインストールが可能です。<br/>
