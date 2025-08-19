gdjs.fase_322Code = {};
gdjs.fase_322Code.localVariables = [];
gdjs.fase_322Code.GDNewSpriteObjects1= [];
gdjs.fase_322Code.GDNewSpriteObjects2= [];
gdjs.fase_322Code.GDNewTileMapObjects1= [];
gdjs.fase_322Code.GDNewTileMapObjects2= [];
gdjs.fase_322Code.GDNewTileMap3Objects1= [];
gdjs.fase_322Code.GDNewTileMap3Objects2= [];
gdjs.fase_322Code.GDNewTileMap4Objects1= [];
gdjs.fase_322Code.GDNewTileMap4Objects2= [];
gdjs.fase_322Code.GDNewSprite5Objects1= [];
gdjs.fase_322Code.GDNewSprite5Objects2= [];
gdjs.fase_322Code.GDNewSprite3Objects1= [];
gdjs.fase_322Code.GDNewSprite3Objects2= [];
gdjs.fase_322Code.GDNewSprite2Objects1= [];
gdjs.fase_322Code.GDNewSprite2Objects2= [];
gdjs.fase_322Code.GDNewTileMap2Objects1= [];
gdjs.fase_322Code.GDNewTileMap2Objects2= [];
gdjs.fase_322Code.GDNewSprite4Objects1= [];
gdjs.fase_322Code.GDNewSprite4Objects2= [];
gdjs.fase_322Code.GDNewSprite6Objects1= [];
gdjs.fase_322Code.GDNewSprite6Objects2= [];
gdjs.fase_322Code.GDNewSprite7Objects1= [];
gdjs.fase_322Code.GDNewSprite7Objects2= [];
gdjs.fase_322Code.GDNewSprite8Objects1= [];
gdjs.fase_322Code.GDNewSprite8Objects2= [];
gdjs.fase_322Code.GDTileset_9595cenarioObjects1= [];
gdjs.fase_322Code.GDTileset_9595cenarioObjects2= [];
gdjs.fase_322Code.GDPirataObjects1= [];
gdjs.fase_322Code.GDPirataObjects2= [];


gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite5Objects1Objects = Hashtable.newFrom({"NewSprite5": gdjs.fase_322Code.GDNewSprite5Objects1});
gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.fase_322Code.GDNewSprite3Objects1});
gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite5Objects1Objects = Hashtable.newFrom({"NewSprite5": gdjs.fase_322Code.GDNewSprite5Objects1});
gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs.fase_322Code.GDNewSprite4Objects1});
gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs.fase_322Code.GDNewSprite4Objects1});
gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite5Objects1Objects = Hashtable.newFrom({"NewSprite5": gdjs.fase_322Code.GDNewSprite5Objects1});
gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite5Objects1Objects = Hashtable.newFrom({"NewSprite5": gdjs.fase_322Code.GDNewSprite5Objects1});
gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite8Objects1Objects = Hashtable.newFrom({"NewSprite8": gdjs.fase_322Code.GDNewSprite8Objects1});
gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite5Objects1Objects = Hashtable.newFrom({"NewSprite5": gdjs.fase_322Code.GDNewSprite5Objects1});
gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs.fase_322Code.GDNewSprite4Objects1});
gdjs.fase_322Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.fase_322Code.GDNewSprite3Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.fase_322Code.GDNewSprite5Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite5Objects1Objects, gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite3Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase_322Code.GDNewSprite3Objects1 */
{for(var i = 0, len = gdjs.fase_322Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.fase_322Code.GDNewSprite3Objects1[i].deleteFromScene(runtimeScene);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.fase_322Code.GDNewSprite4Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.fase_322Code.GDNewSprite5Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite5Objects1Objects, gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite4Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase_322Code.GDNewSprite5Objects1 */
{for(var i = 0, len = gdjs.fase_322Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.fase_322Code.GDNewSprite5Objects1[i].deleteFromScene(runtimeScene);
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.fase_322Code.GDNewSprite5Objects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.fase_322Code.GDNewSprite5Objects1.length !== 0 ? gdjs.fase_322Code.GDNewSprite5Objects1[0] : null), true, "Layer2", 0);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.fase_322Code.GDNewSprite4Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.fase_322Code.GDNewSprite5Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite4Objects1Objects, gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite5Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10156156);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.fase_322Code.GDNewSprite5Objects1 */
{runtimeScene.getScene().getVariables().getFromIndex(0).sub(1);
}{/* Unknown object - skipped. */}{for(var i = 0, len = gdjs.fase_322Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.fase_322Code.GDNewSprite5Objects1[i].setX(31);
}
}{for(var i = 0, len = gdjs.fase_322Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.fase_322Code.GDNewSprite5Objects1[i].setY(519);
}
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "perdeu", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.fase_322Code.GDNewSprite5Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.fase_322Code.GDNewSprite8Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite5Objects1Objects, gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite8Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewTileMap3"), gdjs.fase_322Code.GDNewTileMap3Objects1);
{for(var i = 0, len = gdjs.fase_322Code.GDNewTileMap3Objects1.length ;i < len;++i) {
    gdjs.fase_322Code.GDNewTileMap3Objects1[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "perdeu", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.fase_322Code.GDNewSprite4Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.fase_322Code.GDNewSprite5Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite5Objects1Objects, gdjs.fase_322Code.mapOfGDgdjs_9546fase_9595322Code_9546GDNewSprite4Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase_322Code.GDNewSprite5Objects1 */
{for(var i = 0, len = gdjs.fase_322Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.fase_322Code.GDNewSprite5Objects1[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "policia", false);
}}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.fase_322Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.fase_322Code.GDNewSpriteObjects1.length = 0;
gdjs.fase_322Code.GDNewSpriteObjects2.length = 0;
gdjs.fase_322Code.GDNewTileMapObjects1.length = 0;
gdjs.fase_322Code.GDNewTileMapObjects2.length = 0;
gdjs.fase_322Code.GDNewTileMap3Objects1.length = 0;
gdjs.fase_322Code.GDNewTileMap3Objects2.length = 0;
gdjs.fase_322Code.GDNewTileMap4Objects1.length = 0;
gdjs.fase_322Code.GDNewTileMap4Objects2.length = 0;
gdjs.fase_322Code.GDNewSprite5Objects1.length = 0;
gdjs.fase_322Code.GDNewSprite5Objects2.length = 0;
gdjs.fase_322Code.GDNewSprite3Objects1.length = 0;
gdjs.fase_322Code.GDNewSprite3Objects2.length = 0;
gdjs.fase_322Code.GDNewSprite2Objects1.length = 0;
gdjs.fase_322Code.GDNewSprite2Objects2.length = 0;
gdjs.fase_322Code.GDNewTileMap2Objects1.length = 0;
gdjs.fase_322Code.GDNewTileMap2Objects2.length = 0;
gdjs.fase_322Code.GDNewSprite4Objects1.length = 0;
gdjs.fase_322Code.GDNewSprite4Objects2.length = 0;
gdjs.fase_322Code.GDNewSprite6Objects1.length = 0;
gdjs.fase_322Code.GDNewSprite6Objects2.length = 0;
gdjs.fase_322Code.GDNewSprite7Objects1.length = 0;
gdjs.fase_322Code.GDNewSprite7Objects2.length = 0;
gdjs.fase_322Code.GDNewSprite8Objects1.length = 0;
gdjs.fase_322Code.GDNewSprite8Objects2.length = 0;
gdjs.fase_322Code.GDTileset_9595cenarioObjects1.length = 0;
gdjs.fase_322Code.GDTileset_9595cenarioObjects2.length = 0;
gdjs.fase_322Code.GDPirataObjects1.length = 0;
gdjs.fase_322Code.GDPirataObjects2.length = 0;

gdjs.fase_322Code.eventsList0(runtimeScene);
gdjs.fase_322Code.GDNewSpriteObjects1.length = 0;
gdjs.fase_322Code.GDNewSpriteObjects2.length = 0;
gdjs.fase_322Code.GDNewTileMapObjects1.length = 0;
gdjs.fase_322Code.GDNewTileMapObjects2.length = 0;
gdjs.fase_322Code.GDNewTileMap3Objects1.length = 0;
gdjs.fase_322Code.GDNewTileMap3Objects2.length = 0;
gdjs.fase_322Code.GDNewTileMap4Objects1.length = 0;
gdjs.fase_322Code.GDNewTileMap4Objects2.length = 0;
gdjs.fase_322Code.GDNewSprite5Objects1.length = 0;
gdjs.fase_322Code.GDNewSprite5Objects2.length = 0;
gdjs.fase_322Code.GDNewSprite3Objects1.length = 0;
gdjs.fase_322Code.GDNewSprite3Objects2.length = 0;
gdjs.fase_322Code.GDNewSprite2Objects1.length = 0;
gdjs.fase_322Code.GDNewSprite2Objects2.length = 0;
gdjs.fase_322Code.GDNewTileMap2Objects1.length = 0;
gdjs.fase_322Code.GDNewTileMap2Objects2.length = 0;
gdjs.fase_322Code.GDNewSprite4Objects1.length = 0;
gdjs.fase_322Code.GDNewSprite4Objects2.length = 0;
gdjs.fase_322Code.GDNewSprite6Objects1.length = 0;
gdjs.fase_322Code.GDNewSprite6Objects2.length = 0;
gdjs.fase_322Code.GDNewSprite7Objects1.length = 0;
gdjs.fase_322Code.GDNewSprite7Objects2.length = 0;
gdjs.fase_322Code.GDNewSprite8Objects1.length = 0;
gdjs.fase_322Code.GDNewSprite8Objects2.length = 0;
gdjs.fase_322Code.GDTileset_9595cenarioObjects1.length = 0;
gdjs.fase_322Code.GDTileset_9595cenarioObjects2.length = 0;
gdjs.fase_322Code.GDPirataObjects1.length = 0;
gdjs.fase_322Code.GDPirataObjects2.length = 0;


return;

}

gdjs['fase_322Code'] = gdjs.fase_322Code;
