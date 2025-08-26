const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.EightDir,
		C3.Behaviors.scrollto,
		C3.Behaviors.Orbit,
		C3.Behaviors.Sin,
		C3.Behaviors.Bullet,
		C3.Behaviors.solid,
		C3.Plugins.Text,
		C3.Behaviors.Anchor,
		C3.Plugins.Mouse,
		C3.Plugins.System.Cnds.EveryTick,
		C3.Plugins.Sprite.Acts.SetTowardPosition,
		C3.Plugins.Mouse.Exps.X,
		C3.Plugins.Mouse.Exps.Y,
		C3.Plugins.Mouse.Cnds.OnClick,
		C3.Plugins.Sprite.Acts.Spawn,
		C3.Plugins.System.Cnds.Every,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.System.Cnds.CompareVar,
		C3.Plugins.Sprite.Acts.SetVisible,
		C3.Plugins.Sprite.Acts.SetCollisions,
		C3.Plugins.System.Acts.GoToLayout
	];
};
self.C3_JsPropNameTable = [
	{Background: 0},
	{Chave: 0},
	{"8Direções": 0},
	{CentrarEm: 0},
	{jogador: 0},
	{Órbita: 0},
	{Senóide: 0},
	{Inimigo: 0},
	{Porta: 0},
	{Projétil: 0},
	{TiroInimigo: 0},
	{Tirojogador: 0},
	{Sólido: 0},
	{Solido: 0},
	{Fase2: 0},
	{Âncora: 0},
	{Pontos: 0},
	{Mouse: 0},
	{Chaveporta: 0},
	{Destravachave: 0}
];

self.InstanceType = {
	Background: class extends self.ISpriteInstance {},
	Chave: class extends self.ISpriteInstance {},
	jogador: class extends self.ISpriteInstance {},
	Inimigo: class extends self.ISpriteInstance {},
	Porta: class extends self.ISpriteInstance {},
	TiroInimigo: class extends self.ISpriteInstance {},
	Tirojogador: class extends self.ISpriteInstance {},
	Solido: class extends self.ISpriteInstance {},
	Fase2: class extends self.ITextInstance {},
	Pontos: class extends self.ITextInstance {},
	Mouse: class extends self.IInstance {}
}